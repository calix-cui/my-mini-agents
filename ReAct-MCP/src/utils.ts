import chalk from "chalk";

export function logTitle(message: string) {
    const totalLength = 80;
    const messageLength = message.length;
    const paddingLength = Math.floor((totalLength - messageLength) / 2);
    const padding = " ".repeat(paddingLength);
    const title = `${padding}${message}${padding}`;
    console.log(chalk.bgBlueBright.white(title));
}
