/**
 * Class representing a POS (Point of Sale) receipt.
 * This class provides methods to build and format receipt content
 * using ESC/POS commands for thermal printers.
 */
class PosReceipt {
    constructor() {
        /**
         * @property {Array<string>} content - The array holding the ESC/POS commands for the receipt.
         */
        this.content = [];
        this.init();
    }

    static get Styles() {
        return {
            LEFT: 'left',
            CENTER: 'center',
            RIGHT: 'right',
            BOLD: 'bold',
            BIG: 'big',
        };
    }

    init() {
        this.content.push('\x1B\x40'); // ESC @ - Reset command
    }

    build() {
        return this.content;
    }

    leftAlign() {
        this.content.push('\x1B\x61\x00'); // ESC a 0 - Left alignment
        return this;
    }

    centerAlign() {
        this.content.push('\x1B\x61\x01'); // ESC a 1 - Center alignment
        return this;
    }

    rightAlign() {
        this.content.push('\x1B\x61\x02'); // ESC a 2 - Right alignment
        return this;
    }

    text(text = '', styles = []) {
        styles.forEach((style) => {
            switch (style) {
                case PosReceipt.Styles.LEFT:
                    this.leftAlign();
                    break;
                case PosReceipt.Styles.CENTER:
                    this.centerAlign();
                    break;
                case PosReceipt.Styles.RIGHT:
                    this.rightAlign();
                    break;
                case PosReceipt.Styles.BOLD:
                    this.content.push('\x1B\x45\x0D');
                    break;
                case PosReceipt.Styles.BIG:
                    this.content.push('\x1D\x21\x11');
                    break;
                default:
                    break;
            }
        });

        this.content.push(text);
        return this;
    }

    bigText(text = '') {
        this.content.push('\x1D\x21\x11'); // GS ! 17 - Double height and width
        this.content.push(text);
        return this;
    }

    normalText(text = '') {
        this.content.push('\x1D\x21\x00'); // GS ! 0 - Normal text
        this.content.push(text);
        return this;
    }

    boldText(text = '') {
        this.content.push('\x1B\x45\x0D'); // ESC E 13 - Bold on
        this.content.push(text);
        this.content.push('\x1B\x45\x0A'); // ESC E 10 - Bold off
        return this;
    }

    divider() {
        this.content.push('\n------------------------------\n');
        return this;
    }

    breakLine(lines = 1) {
        this.content.push('\n'.repeat(lines));
        return this;
    }

    cutPaper() {
        this.content.push('\x1D\x56\x41'); // GS V A - Full cut
        return this;
    }

    openCashDrawer() {
        this.content.push('\x10\x14\x01\x00\x05'); // DLE DC4 - Open cash drawer
        return this;
    }
}