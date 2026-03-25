import { invoke } from "@tauri-apps/api/core"

export const init_timer_event=()=>{
	invoke("init_timer_event").catch(console.error)
}
