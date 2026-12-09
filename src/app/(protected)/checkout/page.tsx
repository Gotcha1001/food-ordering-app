import CheckoutPageComponent from "@/components/checkout/CheckoutPageComponent";
import { getUserAddress } from "@/server-actions/checkout/getUserAddress";

export default async function CheckoutPage() {
  const result = await getUserAddress();

  return (
    <CheckoutPageComponent
      email={result.email}
      address={result.success ? result.address : null}
    />
  );
}
