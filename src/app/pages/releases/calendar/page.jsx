import {redirect} from "next/navigation";
import {months} from "@/lib/helper.js";

export const dynamic = "force-dynamic";

export default function Calendar() {
	redirect(`/pages/releases/calendar/${months[new Date().getMonth()]}`)
}
