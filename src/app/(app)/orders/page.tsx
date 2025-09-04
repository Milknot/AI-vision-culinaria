import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-4xl font-bold">Order Management</h1>
        <p className="text-muted-foreground">Point-of-sale, order tracking, and payment processing.</p>
      </header>
      <Card className="flex flex-1 flex-col items-center justify-center border-dashed py-24">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 rounded-full bg-secondary p-4">
            <ShoppingCart className="h-12 w-12 text-muted-foreground" />
          </div>
          <CardTitle className="font-headline text-2xl">Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">The full point-of-sale interface is currently under development.</p>
        </CardContent>
      </Card>
    </div>
  );
}
