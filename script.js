class TrimCard extends HTMLElement {
    static observedAttributes = ["trim_src", "trim", "ability-name", "ability", "ability-cd", "passive-name", "passive"];

    constructor() {
        super();
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        this.render();
    }

    render() {
        const abilityName = this.getAttribute("ability-name")
        const abilityDesc = this.getAttribute("ability")
        const abilityCd = this.getAttribute("ability-cd")

        const passiveName = this.getAttribute("passive-name")
        const passiveDesc = this.getAttribute("passive")

        this.innerHTML = `
            <div class="card w-100 m-2" style="min-width: 20rem; max-width: 25rem">
                <div class="card-body">
                    <div class="hstack gap-4">
                        <img src="${this.getAttribute("trim_src")}" alt="${this.getAttribute("trim")} armor trim image" width="60">
                        <h2 class="card-title"><strong>${this.getAttribute("trim")}</strong></h2>
                    </div>
                    <br>
                    ${passiveDesc ? `
                        <h5>
                            <strong>Passive</strong>
                            <em>${passiveName}</em>
                        </h5>
                        <p>${passiveDesc}</p>
                     ` : ""}
                    
                    ${abilityDesc ? `
                        <h5>
                            <strong>Ability</strong>
                            <em>${abilityName}</em>
                        </h5>
                        <p>${abilityDesc}</p>
                        <p><em>Cooldown: ${abilityCd}</em></p>
                     ` : ""}
                </div>
            </div>
    `;
    }
}

customElements.define("trim-card", TrimCard);