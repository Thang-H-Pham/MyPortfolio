/** "Asia/Jakarta" -> "Jakarta", "America/Argentina/Buenos_Aires" -> "Buenos Aires". */
import { person } from "@/resources";

export function cityFromTimeZone(timeZone: string): string {
  if (person.city && timeZone === person.location) return person.city;
  const city = timeZone.split("/").pop() ?? "";
  return city.replace(/_/g, " ");
}
