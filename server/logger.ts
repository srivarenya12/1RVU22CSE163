import axios from "axios";

const LOG_API = "http://20.244.56.144/evaluation-service/logs";

export type Stack = "backend" | "frontend";
export type Level = "debug" | "info" | "warn" | "error" | "fatal";
export type BackendPackage =
  | "cache"
  | "controller"
  | "cron_job"
  | "db"
  | "domain"
  | "handler"
  | "repository"
  | "route"
  | "service";
export type SharedPackage = "auth" | "config" | "middleware" | "utils";

export async function Log(
  stack: Stack,
  level: Level,
  packageName: BackendPackage | SharedPackage,
  message: string,
  token: string
): Promise<void> {
  try {
    const res = await axios.post(
      LOG_API,
      {
        stack,
        level,
        package: packageName,
        message,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("✅ Log created:", res.data);
  } catch (err: any) {
    console.error("❌ Failed to log:", err.message);
  }
}
