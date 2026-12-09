/** Entry point: the experience chooser, or the visitor's last choice */
export const HOME_HREF = "/";
/** Always shows the experience chooser, even for returning visitors */
export const CHOOSER_HREF = "/?choose";
/** The simple, recruiter-friendly homepage */
export const QUICK_HREF = "/home";
/** The 3D vending machine */
export const MACHINE_HREF = "/play";

/** Cookie that remembers which homepage a visitor chose */
export const EXPERIENCE_COOKIE = "experience";
export type Experience = "quick" | "interactive";
