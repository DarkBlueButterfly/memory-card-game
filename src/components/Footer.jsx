import Icon from "@mdi/react";
import { mdiGithub } from "@mdi/js";

export function Footer({ children }) {
  return (
    <div className="footer">
      <a href="https://github.com/DarkBlueButterfly">
        <Icon path={mdiGithub} size={1} />
        <p>Developed by DarkBlueButterfly</p>
      </a>
      {children}
    </div>
  );
}
