import { redirect } from "next/navigation";

// A timeline needs an existing or newly created browser-local project.
export default function EditorStart() {
  redirect("/projects");
}
