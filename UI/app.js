function precedence(c) {
    if (c === '^') return 3;
    if (c === '*' || c === '/') return 2;
    if (c === '+' || c === '-') return 1;
    return -1;
}

function isOperator(c) {
    return ['+', '-', '*', '/', '^'].includes(c);
}

function infixToPostfix(exp) {
    let stack = [];
    let result = '';
    for (let i = 0; i < exp.length; i++) {
        let c = exp[i];
        if (/[a-zA-Z0-9]/.test(c)) {
            result += c;
        } else if (c === '(') {
            stack.push(c);
        } else if (c === ')') {
            while (stack.length && stack[stack.length-1] !== '(') {
                result += stack.pop();
            }
            stack.pop();// remove '('
        } else if (isOperator(c)) {
            while (
                stack.length &&
                precedence(c) <= precedence(stack[stack.length-1])
            ) {
                result += stack.pop();
            }
            stack.push(c);
        }
    }
    while (stack.length) {
        result += stack.pop();
    }
    return result;
}

function reverse(str) {
    return str.split('').reverse().join('');
}

function replaceBrackets(str) {
    let res = '';
    for (let c of str) {
        if (c === '(') res += ')';
        else if (c === ')') res += '(';
        else res += c;
    }
    return res;
}

function infixToPrefix(exp) {
    let rev = reverse(exp);
    rev = replaceBrackets(rev);
    let post = infixToPostfix(rev);
    return reverse(post);
}

function convert() {
    const expression = document.getElementById('expression').value.replace(/\s/g, '');
    if (!expression) {
        document.getElementById('output').innerHTML = 'Enter an expression.';
        return;
    }
    const postfix = infixToPostfix(expression);
    const prefix = infixToPrefix(expression);
    document.getElementById('output').innerHTML =
      `<b>Postfix:</b> ${postfix}<br><b>Prefix:</b> ${prefix}`;
}
