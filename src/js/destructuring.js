export default function openSpecial(object) {
    const { special: specialAttack } = object;
    for (const item of specialAttack) {
        if (!(item.hasOwnProperty('description'))) {
            item.description = 'Описание недоступно';
        }
    }
    return specialAttack;
}