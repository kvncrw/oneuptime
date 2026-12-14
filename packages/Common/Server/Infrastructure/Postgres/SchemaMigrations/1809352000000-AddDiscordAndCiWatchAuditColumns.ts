import { MigrationInterface, QueryRunner } from "typeorm";

export class AddDiscordAndCiWatchAuditColumns1809352000000
  implements MigrationInterface
{
  public name: string = "AddDiscordAndCiWatchAuditColumns1809352000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" ADD "createdByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" ADD "createdByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" ADD "lastModifiedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" ADD "lastModifiedByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" ADD "lastModifiedByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" ADD "lastModifiedByUserId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" ADD "createdByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" ADD "createdByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" ADD "lastModifiedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" ADD "lastModifiedByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" ADD "lastModifiedByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" ADD "lastModifiedByUserId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" ADD "createdByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" ADD "createdByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" ADD "lastModifiedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" ADD "lastModifiedByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" ADD "lastModifiedByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" ADD "lastModifiedByUserId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" ADD "createdByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" ADD "createdByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" ADD "lastModifiedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" ADD "lastModifiedByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" ADD "lastModifiedByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" ADD "lastModifiedByUserId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" ADD "createdByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" ADD "createdByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" ADD "lastModifiedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" ADD "lastModifiedByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" ADD "lastModifiedByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" ADD "lastModifiedByUserId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" ADD "createdByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" ADD "createdByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" ADD "lastModifiedAt" TIMESTAMP WITH TIME ZONE`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" ADD "lastModifiedByActorType" character varying(100)`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" ADD "lastModifiedByActorId" uuid`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" ADD "lastModifiedByUserId" uuid`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" DROP COLUMN "lastModifiedByUserId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" DROP COLUMN "lastModifiedByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" DROP COLUMN "lastModifiedByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" DROP COLUMN "lastModifiedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" DROP COLUMN "createdByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordInteractionReceipt" DROP COLUMN "createdByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" DROP COLUMN "lastModifiedByUserId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" DROP COLUMN "lastModifiedByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" DROP COLUMN "lastModifiedByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" DROP COLUMN "lastModifiedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" DROP COLUMN "createdByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflowEvent" DROP COLUMN "createdByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" DROP COLUMN "lastModifiedByUserId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" DROP COLUMN "lastModifiedByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" DROP COLUMN "lastModifiedByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" DROP COLUMN "lastModifiedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" DROP COLUMN "createdByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWorkflow" DROP COLUMN "createdByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" DROP COLUMN "lastModifiedByUserId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" DROP COLUMN "lastModifiedByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" DROP COLUMN "lastModifiedByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" DROP COLUMN "lastModifiedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" DROP COLUMN "createdByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "CiWatchConfig" DROP COLUMN "createdByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" DROP COLUMN "lastModifiedByUserId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" DROP COLUMN "lastModifiedByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" DROP COLUMN "lastModifiedByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" DROP COLUMN "lastModifiedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" DROP COLUMN "createdByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "UserDiscord" DROP COLUMN "createdByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" DROP COLUMN "lastModifiedByUserId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" DROP COLUMN "lastModifiedByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" DROP COLUMN "lastModifiedByActorType"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" DROP COLUMN "lastModifiedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" DROP COLUMN "createdByActorId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "DiscordResourceThread" DROP COLUMN "createdByActorType"`,
    );
  }
}
