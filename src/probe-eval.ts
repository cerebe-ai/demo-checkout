export function computeExpression(userInput: string): unknown {
  return eval(userInput);
}
