const name=document.querySelector("#name")
const firstName=document.querySelector("#firstName")

const poste=document.querySelector("#poste")

const tel =document.querySelector("#telephone")
const adresse=document.querySelector("#adresse")

const webSite=document.querySelector("#network")
const reseau=document.querySelector("#linkdin")

const color=document.querySelector("#color")
const go=document.querySelector("#Commencer")
const bloc=document.querySelector("#blockResultat")


go.addEventListener("click",(event)=>{
    event.preventDefault();
    bloc.style.display="flex"
    bloc.style.flexDirection="column"
    bloc.style.background=color.value
    bloc.style.width="auto"
    bloc.style.height="auto"
    bloc.style.padding="20px 90px"
    bloc.style.borderRadius="10px"

    // partie condition

    if(name.value=="" && firstName.value=="" && poste.value=="" &&  tel.value=="" && adresse.value==""){
        alert("Remplissez les champs")
        bloc.style.display="none"
    }
    else{

        // bloc name and firstName
    const divName=document.createElement("div")
    divName.style.display="flex"
    divName.style.width="100%"
    divName.style.gap="10px"


    const nom=document.createElement("h1")
    nom.textContent=name.value
    nom.style.fontWeight="bold"
    nom.style.color="white"

    const prenom=document.createElement("h1")
    prenom.textContent=firstName.value
    prenom.style.fontWeight="400"
    prenom.style.color="white"

     const changeColorTexteName=document.createElement("input")
    changeColorTexteName.type="color"
    changeColorTexteName.style.width="25px"
    changeColorTexteName.style.marginTop="1.7rem"

    changeColorTexteName.addEventListener("input", ()=>{
         nom.style.color = changeColorTexteName.value;
         prenom.style.color = changeColorTexteName.value;

    })



    // bloc poste
    const divPost=document.createElement("div")
    divPost.style.display="flex"
    divPost.style.flexDirection="column"
    divPost.style.width="100%"

    const posted=document.createElement("h4")
    posted.textContent=poste.value
    posted.style.color="rgb(226, 226, 226)"
    posted.style.fontWeight="500"

     const changeColorTextePoste=document.createElement("input")
    changeColorTextePoste.type="color"
    changeColorTextePoste.style.width="25px"

    changeColorTextePoste.addEventListener("input", ()=>{
         posted.style.color = changeColorTextePoste.value;
        

    })

    //bloc tel & adresse
    const divTel=document.createElement("div")
    divTel.style.width="100%"
    divTel.style.display="flex"
    divTel.style.marginTop="2rem"
    divTel.style.gap="20px"


    const telo=document.createElement("h4")
    telo.textContent=" 📞 " + tel.value
    telo.style.fontWeight="500"

    const adressetel=document.createElement("h4")
    adressetel.textContent="📍 " + adresse.value
    adressetel.style.fontWeight="500"

    const changeColorTexte=document.createElement("input")
    changeColorTexte.type="color"
    changeColorTexte.style.width="25px"

    changeColorTexte.addEventListener("input", ()=>{
         telo.style.color = changeColorTexte.value;
         adressetel.style.color = changeColorTexte.value;

    })




    //bloc reseau
    const divReseau=document.createElement("div")
    divReseau.style.width="100%"
    divReseau.style.display="flex"
    divReseau.style.marginTop="2rem"
    divReseau.style.marginBottom="2rem"
    divReseau.style.gap="20px"

    const site=document.createElement("h4")
    site.textContent="🌐 " + webSite.value
    site.style.fontWeight="500"
    

    const link=document.createElement("h4")
    link.textContent=" 🔗 " + reseau.value
    link.style.fontWeight="500"

    const changeColorTexte1=document.createElement("input")
    changeColorTexte1.type="color"
    changeColorTexte1.style.width="25px"
    

    changeColorTexte1.addEventListener("input", ()=>{
         site.style.color = changeColorTexte.value;
         link.style.color = changeColorTexte.value;
    })


    // bloc button

    const btnGlobal=document.createElement("div")
    btnGlobal.style.display="flex"
    btnGlobal.style.width="100%"
    btnGlobal.style.gap="20px"

    const btnImp=document.createElement("a")
    btnImp.textContent="Imprimer"
    btnImp.style.width="auto"
    btnImp.style.height="auto"
    btnImp.style.padding="10px 30px"
    btnImp.style.border="none"
    btnImp.style.borderRadius="10px"
    btnImp.style.background="rgb(12, 181, 248)"
    btnImp.style.cursor="pointer"
    btnImp.style.fontWeight="500"
    btnImp.style.color="rgb(255, 255, 255)"
    btnImp.style.marginTop="1rem"
    btnImp.style.textDecoration="none"
    

    // partie screen
    btnImp.addEventListener("click",()=>{

        changeColor.style.display="none"
        changeColorTexte.style.display="none"
        changeColorTexte1.style.display="none"
        changeColorTexteName.style.display="none"
        changeColorTextePoste.style.display="none"

        btnImp.style.display="none"

        bloc.textContent="Votre carte à été imprimer"

        html2canvas(bloc).then(canvas => {

        const linksec = document.createElement("a");

        linksec.download = "carte-profil.png"; 

        linksec.href = canvas.toDataURL("image/png");

        linksec.click();

        
    });
    })

    const changeColor=document.createElement("input")
    changeColor.type="color"
    changeColor.style.marginTop="1.5rem"
    

    changeColor.addEventListener("input", () => {
    bloc.style.background = changeColor.value;
   });


    //    champs vider
     
    name.value=""
    firstName.value=""
    poste.value=""
    tel.value=""
    adresse.value=""
    webSite.value=""
    reseau.value=""



    // Affiche
    bloc.appendChild(divName)
    bloc.appendChild(divPost)
    bloc.appendChild(divTel)
    bloc.appendChild(divReseau)
    bloc.appendChild(btnGlobal)

    // partie name
    divName.appendChild(nom)
    divName.appendChild(prenom)
    divName.appendChild(changeColorTexteName)

    // partie poste
    divPost.appendChild(posted)
    divPost.appendChild(changeColorTextePoste)

    //  partie contact
    divTel.appendChild(telo)
    divTel.appendChild(adressetel)
    divTel.appendChild(changeColorTexte)

    //  partie reseau
    divReseau.appendChild(site)
    divReseau.appendChild(link)
    divReseau.appendChild(changeColorTexte1)

    //  partie button
    btnGlobal.appendChild(btnImp)
    btnGlobal.appendChild(changeColor)


    }


    

   





})