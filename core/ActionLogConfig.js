export const ActionLogConfig = {
  maxLines: 10,
  messages: {
    fireStarted: "acendeu a fogueira",
    coldDamage: "a fogueira esta apagada, voce esta com frio. - {amount} vida",
    woodThornCut: "voce se cortou em alguns espinhos enquanto procurava madeira. - {amount} vida",
    foodThornCut: "voce se cortou em alguns espinhos enquanto procurava alimento. - {amount} vida",
    actionStumble: "voce tropecou enquanto coletava {resource} e torceu o tornozelo. - {amount} vida",
    hungerLow: "voce esta com fome. coma alguma coisa",
    thirstLow: "voce esta com sede. beba alguma coisa",
    woodStarted: "coletando madeira",
    woodFinished: "voce coletou {amount} madeira(s)",
    woodNothingFound: "dessa vez voce nao encontrou nenhuma madeira",
    foodSearchStarted: "procurando alimento",
    foodSearchFinished: "voce encontrou {amount} alimento(s)",
    waterSearchStarted: "procurando agua",
    waterSearchFinished: "voce encontrou {amount} agua(s) suja(s)",
    waterNothingFound: "dessa vez voce nao encontrou nenhuma agua",
    areaSearchStarted: "vasculhando area",
    areaSearchFoundHerb: "voce encontrou erva medicinal",
    areaSearchFoundCloth: "voce encontrou um pedaco de pano",
    areaSearchFoundCan: "voce encontrou uma latinha",
    areaSearchNothing: "dessa vez voce nao encontrou nada",
    foodConsumed: "voce comeu 1 alimento",
    waterDrank: "voce bebeu agua suja",
    combineSuccess: "combinacao valida. voce criou um curativo",
    combineInvalid: "combinacao invalida",
    bandageUsed: "voce usou curativo e recuperou {heal} de vida"
  }
};

export function getActionMessage(key, data = {}) {
  const template = ActionLogConfig.messages[key] ?? key;

  return template.replace(/\{(\w+)\}/g, (_, token) => {
    const value = data[token];
    return value === undefined ? `{${token}}` : String(value);
  });
}
