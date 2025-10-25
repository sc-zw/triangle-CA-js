function get(col, row) {
    return col * global_rows + row;
}
function rowValue(col, row) {
    let exponent = neighbors - 1;
    let sum = 0;
    let this_col = 0;
    let this_row = fixedIndex(row, global_rows);
    for (let col_mod = -span; col_mod <= span; col_mod++) {
        this_col = fixedIndex(col + col_mod, global_cols);
        sum += (Math.pow(states, exponent)) * cells[get(this_col, this_row)];
        exponent -= 1;
    }
    return sum;
}

function fixedIndex(x, modulus) {
    if (x >= 0 && x < modulus)
        return x;
    if (x < 0) {
        while (x < 0) {
            x += modulus;
        }
        ;
        return x;
    }
    while (x >= modulus) {
        x -= modulus;
    }
    return x;
}
function seedAutomata() {
    seed_string = "";
    for (let col = 0; col < global_cols; col++) {
        cells[get(col, 0)] = Math.floor(Math.random() * states);
        seed_string += cells[get(col, 0)].toString();
    }
    calculateAutomata();
    plotAutomata();
}

function seedFilter() {
    filter_length = Math.pow(states, neighbors);
    span = Math.floor(neighbors / 2);
    for (let c = 0; c < filter_length; c++) {
        filter[c] = Math.floor(Math.random() * states);
    }
    (document.getElementById("rule")).value = filter_string(filter);
    calculateAutomata();
    plotAutomata();
}
function calculateAutomata() {
    for (let r = 0; r < global_rows - 1; r++) {
        for (let c = 0; c < global_cols; c++) {
            cells[get(c, r + 1)] = filter[rowValue(c, r)];
        }
    }
}

function update_text_data() {
    fs = filter_string(filter);
    text_data = fs;
    text_data += "\n\n";
    for (let r = 0; r < global_rows; r++) {
        for (let i = 0; i < r; i++) text_data += "  ";
        for (let c = r; c < global_cols - r; c++) 
                if (cells[get(c, r)] == 0) text_data += "O "; else text_data += "| ";
        text_data += "\n";
    }
}

function filter_string(filter) {
    fs = "";
    for (let j = 0; j < filter_length; j++) 
    if (filter[j] == 0) fs += "O"; else fs += "|";
    return fs.split('').reverse().join('');
}