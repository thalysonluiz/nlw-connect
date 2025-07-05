import { ArrowRight, Copy } from "lucide-react";
import { Button } from "@/components/button";
import { IconButton } from "@/components/icon-button";
import { InputField, InputIcon, InputRoot } from "@/components/input";

export default function Home() {
  return (
    <main>
      <div>Hello world!</div>
      <Button>
        Enviar
        <ArrowRight />
      </Button>
      <IconButton>
        <Copy />
      </IconButton>

      <InputRoot>
        <InputIcon>
          <Copy />
        </InputIcon>
        <InputField />
      </InputRoot>
      <InputRoot
        error
      >
        <InputIcon>
          <Copy />
        </InputIcon>
        <InputField />
      </InputRoot>
    </main>
  );
}
