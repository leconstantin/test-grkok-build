import { SiteHeader } from "@/features/dashboard/_shared/header";
import { ChartAreaInteractive } from "@/features/dashboard/overview/chart-area-interactive";
import { OverviewTabs } from "@/features/dashboard/overview/tabs";
import { SectionCards } from "@/features/dashboard/overview/section-cards";

export default function Page() {
  return (
    <>
      <SiteHeader title="Overview" />
      <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <OverviewTabs />
          </div>
        </div>
      </div>
    </>
  );
}
