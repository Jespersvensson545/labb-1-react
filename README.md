Min applikation är en uppgiftshanterare där man kan skriva något man ska göra tex läsa en bok i 1h, om man sen kanske inte hinner med 1h så kan man redigera uppgiften så man kanske bara ska läasa i 30 minuter. När man sen är klar med sin task så bockar man i rutan och tasken blir överstruken.

jag använde mig utav JSONPlaceholder api, jag frågade chatt om några så jag valde denhär då den va rätt simpel.

GET
Fungerar på så sätt att när sidan laddas upp så hämtar den 20 uppgifter från apit.

POST
Används genom att man skriver en uppgift eller valfri sak. när man trycker på lägg till så anropas createTodo och då skickas det till apit.

PUT
används både på checkboxen och när man ska redigera en befintlig task.

DELETE
fungerar när man trycker ta bort på sin task man har lagt till.


Dom separata frågorna

Vad innebär det att en webbplats är tillgänglig?

En webbplats som är tillgänglig ska kunna användas av alla. Med det menas att webbplatser måste hålla ett vist krav enligt eu, som tex så ska en webbplats kunna mätas i AA eller tillochmed AAA. Det ska också vara lätt för användaren att använda hemsidan med navigering, färger och den ska vara robust.

Varför är tillgänglighet viktigt vid utveckling av webbapplikationer?

inkludering eftersom det är många av bofolkningen som lider av någon sorts funktionsnedsättnign och den största är nog dålig syn. sen är det lagkrav DOS-lagen i sverige och eu:s direktiv som ställer krav på offentliga webbapplikationer. Sen också för att det ska vara lätt och använda en hemsida så man kan hitta det man söker, på så sätt så ökar också den sidan kunder eller liknande.

Ge tre konkreta exempel på hur ni kan göra en React-applikation mer tillgänglig.

Symatisk html och aria, det innebär att man använder rätt html element för rätt syfte som tex en knapp. Man skriver <button> istället för en <div> där man har satt een onClick. aria label är en osynlig textetikett som gör det lättare för synnedsatta att lässa vart man är någonstans.

sen tangentbordsnavigering. Med det menas att man ska kunna navigera med ändast tangentbordet som tex TAB för att hoppa mellan rader, ENTER för att bekräfta något och ESCAPE för att avbbryta något.

Och till sist en synligt bra hemsida. man kan tex ha en FOKUSINDIKATOR som gör att när man tex navigerar med tab så ser man vart man är via en ram runt elementet. Sen dedär med att allt ska vara synligt. man ska tex inte ha gult på vitt eller vitt på gult för dom färgerna smälter lätt ihop medans svart och vitt har större kontraster och man kan se vad som står. 
