use tauri::Runtime;

#[tauri::command]
pub fn init_timer_event<R: Runtime>(_app: tauri::AppHandle<R>, _window: tauri::Window<R>) -> Result<(), String> {
    println!("init_time_event invoked!");
    Ok(())
}