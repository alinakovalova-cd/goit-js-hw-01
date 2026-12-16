// Задача 3. Ширина елемента

function getElementWidth(content, padding, border) {
    const getContentValue = Number.parseFloat(content);
    const getPaddingValue = Number.parseFloat(padding);
    const getBorderValue = Number.parseFloat(border);

    const count = getContentValue + getPaddingValue * 2 + getBorderValue * 2;
    return count;
}

console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200

