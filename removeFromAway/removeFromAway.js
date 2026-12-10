const removeFromArray = function(array, ...values) {
    return array.filter(item => !values.includes(item));
};


module.exports = removeFromArray;