import { ArrowRight } from "lucide-react";
import { Button } from "@/components/button";

export default function Home() {
  return (
    <main>
      <div>Hello world!</div>
      <Button>
        Enviar
        <ArrowRight />
      </Button>
    </main>
  );
}
