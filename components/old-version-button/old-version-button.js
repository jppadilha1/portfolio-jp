import Link from "next/link";
import * as Tooltip from "@radix-ui/react-tooltip";
import { NailIcon } from "../icons/nail.js";
import styles from "./old-version-button.module.css";

export function OldVersionButton() {
  return (
    <Tooltip.Provider delayDuration={150}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <Link
            href="/versao-antiga"
            className={styles.button}
            aria-label="Versão antiga"
          >
            <NailIcon className={styles.icon} />
            <span className={styles.label}>Versão antiga</span>
          </Link>
        </Tooltip.Trigger>

        <Tooltip.Portal>
          <Tooltip.Content
            className={styles.tooltip}
            side="bottom"
            align="start"
            sideOffset={10}
            collisionPadding={16}
          >
            <strong className={styles.tooltipTitle}>Feito na unha ✍️</strong>
            <p className={styles.tooltipText}>
              Fiz quando estava estudando pro meu primeiro emprego, bem no
              início do avanço das IAs. Escrevi todo o código, estudei a lib
              do Nodemailer e assisti tutoriais no YouTube pra conseguir fazer.
            </p>
            <Tooltip.Arrow className={styles.tooltipArrow} width={14} height={7} />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
