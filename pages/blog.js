import { UnderConstruction } from "../components/under-construction/under-construction.js";
import { PencilIcon } from "../components/icons/pencil.js";

export default function Blog() {
  return (
    <UnderConstruction title="Blog" icon={<PencilIcon size={28} />}>
      Ainda estou escrevendo os primeiros textos. Em breve eles aparecem por
      aqui.
    </UnderConstruction>
  );
}
