// for round at most two decimal places
function round(num, decimalPlaces = 0) {
    var value = Math.pow(10, decimalPlaces);
    var num = (num * value) * (1 + Number.EPSILON);
    return Math.round(num) / value;
}


// for converting the numbers to rupees format
export const _formatToRupees = (val) => {
    var amount = Number(val).toFixed();
    amount = amount.toString();
    var last_three = amount.substring(amount.length - 3);
    var other_numbers = amount.substring(0, amount.length - 3);
    if (other_numbers != '')
        last_three = ',' + last_three;
    var res = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last_three;
    return res;
}

export function _amountFormat(val) {
    let value = Math.floor(val * 100) / 100;     // rounds value to two decimal places
    value = value.toString().split('.');

    var lastThree = value[0].substring(value[0].length - 3);
    var otherNumbers = value[0].substring(0, value[0].length - 3);
    var decimalValue = (value[1] != undefined) ? Number('0.' + value[1]).toFixed(2).replace(/^0+/, '') : '.00';

    if (otherNumbers != '' && otherNumbers != '-')
        lastThree = ',' + lastThree;

    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree + decimalValue;
    return res;
};

// for converting amount value to amount in words
export const _amountInWords = (val) => {
    // console.log('value for amount fix :;=>', val);
    if (val >= 10000000) {
        val = (val / 10000000);
        val = round(val, 2) + ' crore';
    } else if (val >= 100000) {
        val = (val / 100000);
        val = round(val, 2) + 'L';
    }
    else if (val >= 1000) {
        val = (val / 1000);
        val = round(val, 2) + 'k';
    }
    return val;
}

// Function to get age
export const _getAge = (dateString) => {
    let today = new Date();
    let birthDate = new Date(dateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
};

// Function to return reverse formatted date in YYYY-MM-DD
export const _formatDate = (dateString) => {
    return dateString.split("-").reverse().join("-");
};