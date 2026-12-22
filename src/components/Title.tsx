import { Fragment } from "react";

/** A title whose hyphenated words ("Prompt-to-App") never split across lines. */
const Title = ({ children }: { children: string }) => (
  <>
    {children.split(" ").map((word, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
      </Fragment>
    ))}
  </>
);

export default Title;
