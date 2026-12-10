
class Coprum {
    constructor() {
        this.version = "0.1";
        this.knowledge = JSON.parse(
            localStorage.getItem("coprum_memory") || "{}"
        );
    }

    normalize(text) {
        return text.toLowerCase()
            .replace(/[?!.,]/g, "")
            .trim();
    }

    learn(question, answer) {
        const key = this.normalize(question);
        this.knowledge[key] = answer;

        localStorage.setItem(
            "coprum_memory",
            JSON.stringify(this.knowledge)
        );

        return "I learned something new!";
    }

    think(question) {
        const key = this.normalize(question);

        if (Object.hasOwn(this.knowledge, key)) {
            return this.knowledge[key];
        }

        return null;
    }

    count() {
        return Object.keys(this.knowledge).length;
    }
}

const coprum = new Coprum();
