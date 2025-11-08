#include <stdio.h>
#include <string.h>
#include "converter.h"

int main() {
    char infix[100], postfix[100], prefix[100];
    printf("Enter Infix Expression: ");
    fgets(infix, sizeof(infix), stdin);
    infix[strcspn(infix, "\n")] = '\0';  // Remove newline

    infixToPostfix(infix, postfix);
    infixToPrefix(infix, prefix);

    printf("Postfix: %s\n", postfix);
    printf("Prefix: %s\n", prefix);

    return 0;
}
