import { getTranslations } from "next-intl/server";
import { Title } from "@/components/ui/title";

export default async function HomePage() {
  const t = await getTranslations("HomePage");

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center space-y-6 p-6 text-center">
      <Title size="3xl" text={t("title")} />
      <p className="text-muted-foreground max-w-lg text-xl">
        {t("description")}
      </p>
    </div>
  );
}
