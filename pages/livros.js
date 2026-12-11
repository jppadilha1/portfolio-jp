import { UnderConstruction } from "../components/under-construction/under-construction.js";
import { BookIcon } from "../components/icons/book.js";

export default function Livros() {
  return (
    <UnderConstruction title="Livros" icon={<BookIcon size={28} />}>
      Em breve vou colocar aqui os livros que li e que recomendo.
    </UnderConstruction>
  );
}
