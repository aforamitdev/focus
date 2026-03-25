
#[tauri::command]
fn init_timer_event<R: Runtime>(app: tauri::AppHandle<R>, window: tauri::Window<R>) -> Result<(), String> {
  println!("timer event invoked!!!")
}