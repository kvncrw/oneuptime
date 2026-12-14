import RunCron from "../../Utils/Cron";
import CronRunReport from "../../Utils/CronRunReport";
import type JobDeadline from "Common/Server/Utils/JobDeadline";
import { EVERY_TEN_MINUTE } from "Common/Utils/CronTime";
import OneUptimeDate from "Common/Types/Date";
import Semaphore, {
  SemaphoreLockTimeoutError,
  SemaphoreMutex,
} from "Common/Server/Infrastructure/Semaphore";
import CiWatchIntake, {
  CiWatchReconcileSummary,
} from "Common/Server/Utils/CiWatch/CiWatchIntake";
import logger from "Common/Server/Utils/Logger";

/*
 * CI watch reconcile sweep: every ten minutes, for every enabled project,
 * read the newest completed run per workflow on the watched branch of each
 * linked repository and push it through the same path the webhook uses. A
 * run the webhook already recorded is a no-op, so this only ever adds what
 * a lost delivery would otherwise have hidden.
 */

const JOB_NAME: string = "CiWatch:Reconcile";
const SWEEP_TIMEOUT_MINUTES: number = 9;

/*
 * The job timeout does not stop an overrunning sweep (runJobWithTimeout is
 * a race with no cancellation), so a Redis lock keeps two sweeps from
 * interleaving. Its timeout stays under the ten-minute tick so a crashed
 * holder self-heals within one tick.
 */
const SWEEP_LOCK_KEY: string = JOB_NAME;
const SWEEP_LOCK_NAMESPACE: string = "Workers.Cron";
const SWEEP_LOCK_TIMEOUT_MS: number =
  OneUptimeDate.convertMinutesToMilliseconds(9);

RunCron(
  JOB_NAME,
  {
    schedule: EVERY_TEN_MINUTE,
    runOnStartup: false,
    timeoutInMS: OneUptimeDate.convertMinutesToMilliseconds(
      SWEEP_TIMEOUT_MINUTES,
    ),
  },
  async (
    _deadline?: JobDeadline,
    report: CronRunReport = new CronRunReport(),
  ): Promise<void> => {
    let mutex: SemaphoreMutex;

    try {
      mutex = await Semaphore.lock({
        key: SWEEP_LOCK_KEY,
        namespace: SWEEP_LOCK_NAMESPACE,
        lockTimeout: SWEEP_LOCK_TIMEOUT_MS,
        acquireAttemptsLimit: 1,
      });
    } catch (err) {
      if (err instanceof SemaphoreLockTimeoutError) {
        logger.debug(`${JOB_NAME} - A sweep is already in flight.`);
        return;
      }
      throw err;
    }

    try {
      const summaries: Array<CiWatchReconcileSummary> =
        await CiWatchIntake.reconcileAll();

      for (const summary of summaries) {
        report.partial({
          failed: summary.failedRepositories,
          done: summary.repositories - summary.failedRepositories,
          what: "repositories",
        });
        logger.debug(
          `${JOB_NAME} - project ${summary.projectId.toString()}: ${summary.repositories} repositories (${summary.failedRepositories} failed), ${summary.runsProcessed} runs, ${summary.alerts} alerts${summary.monitorFailure ? ", monitor failure posted" : ""}.`,
        );
      }
    } finally {
      try {
        await Semaphore.release(mutex);
      } catch (err) {
        // A release failure only means the lock expires on its own timeout.
        logger.error(`${JOB_NAME} - Error releasing the sweep lock: ${err}`);
        report.failed(err);
      }
    }
  },
);
