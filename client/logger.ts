import axios from "axios";

const LOG_API = "http://20.244.56.144/evaluation-service/logs";

type Stack = "backend" | "frontend";
type Level = "debug" | "info" | "warn" | "error" | "fatal";
type BackendPackage = "cache" | "controller" | "cron_job" | "db" | "domain" | "handler" | "repository" | "route" | "service";
type FrontendPackage = "component" | "hook" | "page" | "state" | "style";
type SharedPackage = "auth" | "config" | "middleware" | "utils";

export async function Log(
  stack: Stack,
  level: Level,
  packageName: BackendPackage | FrontendPackage | SharedPackage,
  message: string,
  token: string
) {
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
  } catch (err) {
    console.error("❌ Failed to log:", err);
  }
}
