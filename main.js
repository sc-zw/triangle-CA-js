canvas = document.querySelector('canvas');
canvas.addEventListener("mousedown", function (e) {
    getMousePosition(canvas, e);
});
seedFilter();
seedAutomata();
setRule();
calculateAutomata();
update_text_data();
plotAutomata();
