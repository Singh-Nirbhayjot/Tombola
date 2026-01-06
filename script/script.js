let numero=[];
let nestratti=[];
let priga=[];
let cartelle=[];
let trovati=[];
let punto=false;
let ambo=false;
let terna=false;
let quaterna=false;
let cinquina=false;

function crea(){
    numero=[];
    priga=[];
    trovati=[];
    cartelle=[];
    document.getElementById('nestratto').innerHTML="";
    document.getElementById('punteggio').innerHTML="";

    for(let i=1;i<=90;i++){
        numero.push(i);
    }
    for(let i=0;i<numero.length;i++){
        let j= Math.floor(Math.random()*numero.length);
        let cambio = numero[i];
        numero[i]=numero[j];
        numero[j]=cambio;
    }
    let indice =0;
    for(let cartella=0; cartella<6;cartella++){
        let cart=[];            //Cart significa cartella
        for(let riga=0;riga<3;riga++){
            let riga=[];
            for(let colonna=0;colonna<5;colonna++){
                riga.push(numero[indice]);
                indice++;
            }
            cart.push(riga);
        }
        cartelle.push(cart);
    }
    priga=[];
    for(let cartella=0;cartella<6;cartella++){
        priga[cartella]=[];
        for(let riga=0; riga<3;riga++){
            priga[cartella][riga]=0;
        }
    }
    for(let cartella=0;cartella<6;cartella++){
        trovati[cartella]=[];
        for(let riga=0; riga<3;riga++){
            trovati[cartella][riga]=0;
        }
    }
    schedina();
}
function schedina(){
    let html="";
    for(let cartella=0;cartella<6;cartella++){
        html+="<table border='1'>";
        for(let riga=0;riga<3;riga++){
            html+="<tr>";
            for(let colonna=0;colonna<5;colonna++){
                html+="<td id='c"+cartella+"r"+riga+"n"+colonna+"'>"+
                cartelle[cartella][riga][colonna]+"</td>";
            }
            html+="</tr>";
        }
        html+="</table>";
    }
    document.getElementById('tombola').innerHTML=html;
}

function estrai(){
    let num;
    let estratto=true;
   while(estratto==true){
    num=Math.floor(Math.random()*90)+1;
    estratto=false;
    for(let i=0;i<nestratti.length;i++){
        if(nestratti[i]==num){
            estratto=true;
        }
    }
   }
    if(estratto==false){
        nestratti.push(num);
        document.getElementById('nestratto').innerHTML= "Numero estratto:" +num;
    }
    punto=false;
    for(let cartella=0;cartella<6;cartella++){
        for(let riga=0; riga<3;riga++){
            if(priga[cartella][riga]==0){
            for(let colonna=0;colonna<5;colonna++){
                if(cartelle[cartella][riga][colonna]==num){
                    let cella=document.getElementById("c"+cartella+"r"+riga+"n"+colonna);
                    cella.style.backgroundColor="green";
                    trovati[cartella][riga]++;
                if(trovati[cartella][riga]==2 && ambo==false){
                    document.getElementById('punteggio').innerHTML="Ambo in cartella " + (cartella+1) + " a riga " + (riga+1);
                    ambo=true;
                    priga[cartella][riga]=1;
                }
                else if(trovati[cartella][riga]==3 && terna==false){
                    document.getElementById('punteggio').innerHTML="Terna in cartella " + (cartella+1) + " a riga " + (riga+1);
                    terna=true;
                    priga[cartella][riga]=1;
                }
                else if(trovati[cartella][riga]==4 && quaterna==false){
                    document.getElementById('punteggio').innerHTML="Quaterna in cartella " + (cartella+1) + " a riga " + (riga+1);
                    quaterna=true;
                    priga[cartella][riga]=1;
                }
                else if(trovati[cartella][riga]==5 && cinquina==false){
                    document.getElementById('punteggio').innerHTML="Cinquina in cartella " + (cartella+1) + " a riga " + (riga+1);
                    cinquina=true;
                    priga[cartella][riga]=1;
                }
                punto = true;
                break;
            }
        }
        }
        if(punto==true){
            break;
        }
    }
    if(punto==true){
        break;
        }
    }
    for(let cartella=0;cartella<6;cartella++){
        let totriga=0;
        for(let riga=0; riga<3;riga++){
            totriga+=trovati[cartella][riga];
        }
        if(totriga==15){
            document.getElementById('punteggio').innerHTML="TOMBOLA!! nella cartella " + (cartella+1);
            break;
        }
    }

}
