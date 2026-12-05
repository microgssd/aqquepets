import { getSettingsFresh } from "@/lib/settings";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function SettingsPage() {
  const s = await getSettingsFresh();
  return (
    <>
      <h1 className="admin-title">Settings</h1>
      <SettingsForm email={s.email} />
    </>
  );
}
