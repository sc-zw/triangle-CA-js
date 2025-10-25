function plotAutomata() {
    update_text_data();
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.fillStyle = "#FFFFF";
    for (let row = 0; row < global_rows; row++) {
        for (let col = row; col < global_cols - row; col++) {
            pen.fillStyle = color[color_choice[cells[get(col, row)]]];
            pen.beginPath();
            pen.fillText(A[cells[get(col, row)]], Math.floor(col * pixel_width + 7), Math.floor(row * text_height) + 25);
            pen.fill();
        }
    }
}
