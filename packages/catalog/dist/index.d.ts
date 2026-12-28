export type PackageKey = "starter" | "business" | "store" | "custom";
export type Price = {
    min: number;
    max?: number;
    kind: "fixed" | "range" | "quote";
};
export type ServicePackage = {
    key: PackageKey;
    name: string;
    eyebrow: string;
    description: string;
    price: Price;
    features: string[];
    bestFor: string;
};
export declare const servicePackages: ServicePackage[];
export type CarePlan = {
    key: "basic-care" | "business-care" | "store-care";
    name: string;
    priceMonthly: number;
    description: string;
    coverage: string[];
    limits: string;
    backupFrequency: string;
    updateFrequency: string;
    responseTarget: string;
    autoRenewSupported: boolean;
    paystackPlanCode?: string;
    status: "draft-configurable";
};
export declare const carePlans: CarePlan[];
export type AddOn = {
    key: string;
    name: string;
    description: string;
    pricing: "quote" | "fixed";
    oneTime: boolean;
};
export declare const addOns: AddOn[];
export declare function formatNaira(amount: number): string;
export declare function packagePriceLabel(item: ServicePackage): string;
