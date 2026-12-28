import { servicePackages } from "@stack9ja/catalog";
import { OnboardingFlow } from "@/components/OnboardingFlow";

export default async function GetStartedPage({ searchParams }: { searchParams: Promise<{ package?: string; care?: string }> }) {
  const params = await searchParams;
  const selectedPackage = servicePackages.some((item) => item.key === params.package) ? params.package : undefined;
  const selectedCare = params.care;
  return <OnboardingFlow initialPackage={selectedPackage} initialCarePlan={selectedCare} />;
}
