let cep = document.getElementById("cep")

function maskcep(){
    let cep = document.getElementById("cep").value
    document.getElementById("cep").value = cep

    if (cep[2]!="."){
        if (cep[2]!= undefined)
        {
            document.getElementById("cep").value = cep.slice(0,2) + "." + cep[2]
        }
    }

    if (cep[6]!="-"){
        if (cep[6]!= undefined)
        {
            document.getElementById("cep").value = cep.slice(0,6) + "-" + cep[6]
        }
    }
}

let cpf = document.getElementById("cpf")

function maskcpf(){
    let cpf = document.getElementById("cpf").value
    document.getElementById("cpf").value = cpf

    if (cpf[3]!="."){
        if (cpf[3]!= undefined)
        {
            document.getElementById("cpf").value = cpf.slice(0,3) + "." + cpf[3]
        }
    }

    if (cpf[7]!="."){
        if (cpf[7]!= undefined)
        {
            document.getElementById("cpf").value = cpf.slice(0,7) + "." + cpf[7]
        }
    }

    if (cpf[11]!="-"){
        if (cpf[11]!= undefined)
        {
            document.getElementById("cpf").value = cpf.slice(0,11) + "-" + cpf[11]
        }
    }
}

let telefone = document.getElementById("telefone")

function masktelefone(){
    let telefone = document.getElementById("telefone").value
    document.getElementById("telefone").value = telefone

    if (telefone[0]!="("){
        if (telefone[0]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,0) + "(" + telefone[0]
        }
    }

    if (telefone[3]!=")"){
        if (telefone[3]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,3) + ")" + telefone[3]
        }
    }

    if (telefone[4]!=" "){
        if (telefone[4]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,4) + " " + telefone[4]
        }
    }

    if (telefone[6]!=" "){
        if (telefone[6]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,6) + " " + telefone[6]
        }
    }

    if (telefone[11]!="-"){
        if (telefone[11]!= undefined)
        {
            document.getElementById("telefone").value = telefone.slice(0,11) + "-" + telefone[11]
        }
    }
}

let cnpj = document.getElementById("cnpj")

function maskcnpj(){
    let cnpj = document.getElementById("cnpj").value
    document.getElementById("cnpj").value = cnpj

    if (cnpj[2]!="."){
        if (cnpj[2]!= undefined)
        {
            document.getElementById("cnpj").value = cnpj.slice(0,2) + "." + cnpj[2]
        }
    }

    if (cnpj[6]!="."){
        if (cnpj[6]!= undefined)
        {
            document.getElementById("cnpj").value = cnpj.slice(0,6) + "." + cnpj[6]
        }
    }

    if (cnpj[10]!="/"){
        if (cnpj[10]!= undefined)
        {
            document.getElementById("cnpj").value = cnpj.slice(0,10) + "/" + cnpj[10]
        }
    }

    if (cnpj[15]!="-"){
        if (cnpj[15]!= undefined)
        {
            document.getElementById("cnpj").value = cnpj.slice(0,15) + "-" + cnpj[15]
        }
    }
}

let codigo = document.getElementById("codigo")

function maskcodigo(){
    let codigo = document.getElementById("codigo").value
    document.getElementById("codigo").value = codigo

    if (codigo[2]!="_"){
        if (codigo[2]!= undefined)
        {
            document.getElementById("codigo").value = codigo.slice(0,2) + "_" + codigo[2]
        }
    }

    if (codigo[5]!="/"){
        if (codigo[5]!= undefined)
        {
            document.getElementById("codigo").value = codigo.slice(0,5) + "/" + codigo[5]
        }
    }

    if (codigo[6]!="/"){
        if (codigo[6]!= undefined)
        {
            document.getElementById("codigo").value = codigo.slice(0,6) + "/" + codigo[6]
        }
    }

    if (codigo[10]!="-"){
        if (codigo[10]!= undefined)
        {
            document.getElementById("codigo").value = codigo.slice(0,10) + "-" + codigo[10]
        }
    }

    if (codigo[14]!="."){
        if (codigo[14]!= undefined)
        {
            document.getElementById("codigo").value = codigo.slice(0,14) + "." + codigo[14]
        }
    }

    if (codigo[16]!="."){
        if (codigo[16]!= undefined)
        {
            document.getElementById("codigo").value = codigo.slice(0,16) + "." + codigo[16]
        }
    }
}