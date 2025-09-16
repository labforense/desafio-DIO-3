class Heroi {
    /**
     * Uma classe genérica que representa um herói de uma aventura.
     * Esta versão utiliza um objeto estático para mapear tipos a ataques.
     */

    // Objeto estático que mapeia o tipo do herói ao seu ataque específico
    // 'static' significa que esta propriedade pertence à classe 'Heroi', e não a uma instância individual.
    static ataquesPorTipo = {
        mago: "magia",
        guerreiro: "espada",
        monge: "artes marciais",
        ninja: "shuriken"
    };

    /**
     * @param {string} nome O nome do herói.
     * @param {number} idade A idade do herói.
     * @param {string} tipo O tipo do herói (deve ser uma chave no objeto ataquesPorTipo).
     */
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    /**
     * Executa a ação de ataque do herói, buscando o ataque correspondente
     * ao seu tipo no objeto estático da classe.
     */
    atacar() {
        // Busca o ataque no objeto estático.
        // Se a chave (this.tipo) não existir, o resultado será 'undefined'.
        // O operador '||' (OU) nos permite fornecer um valor padrão caso o primeiro seja falso (ou undefined).
        const ataque = Heroi.ataquesPorTipo[this.tipo] || "um ataque desconhecido";

        // Exibindo a mensagem formatada no console usando template literals (crases ``)
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// --- Demonstração de Uso ---

// Criando um array de instâncias da classe Heroi
const herois = [
    new Heroi("Merlin", 980, "mago"),
    new Heroi("Lancelot", 35, "guerreiro"),
    new Heroi("Po", 20, "monge"),
    new Heroi("Hattori Hanzo", 45, "ninja"),
    // Exemplo com um tipo não definido no objeto de mapeamento
    new Heroi("Robin Hood", 28, "arqueiro")
];

// Laço de repetição (usando o método forEach) para invocar o método de cada herói
console.log("--- Demonstração dos Ataques (Versão JavaScript) ---");
herois.forEach(heroi => {
    heroi.atacar();
});

// É possível adicionar novos tipos dinamicamente, assim como na versão Python
console.log("\n--- Adicionando um novo tipo dinamicamente ---");
Heroi.ataquesPorTipo.cavaleiro = "lança";
const heroiCavaleiro = new Heroi("Arthur", 32, "cavaleiro");
heroiCavaleiro.atacar();
