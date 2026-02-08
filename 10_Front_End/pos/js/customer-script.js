const baseUrl = "http://localhost:8080/api/v1/customer";

$(document).ready(function () {
    getAllCustomer()
})

function saveCustomer() {
    const id=$('#id').val()
    const name=$('#name').val()
    const address=$('#address').val()
    $.ajax({
        url:baseUrl,
        method:'POST',
        contentType:'application/json',
        data:JSON.stringify({
            "id":id,
            "name":name,
            "address":address
        }),
        success:function (response) {
            console.log(response)
            getAllCustomer()
            clearCustomer()
            alert("Customer saved successfully!")
        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}
function updateCustomer(){
    const id=$('#id').val()
    const name=$('#name').val()
    const address=$('#address').val()
    $.ajax({
        url:baseUrl,
        method:'PUT',
        contentType:'application/json',
        data:JSON.stringify({
            "id":id,
            "name":name,
            "address":address
        }),
        success:function (response) {
            console.log(response)
            getAllCustomer()
            clearCustomer()
            alert("Customer updated successfully!")
        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}
function deleteCustomer() {
    const id=$('#id').val()
    $.ajax({
        url:baseUrl + '/'+id,
        method:'DELETE',
        success:function (response) {
            console.log(response)
            getAllCustomer()
            clearCustomer()
            alert("Customer deleted successfully!")
        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}
function getAllCustomer() {
    $('#customer-list').empty()

    $.ajax({
        url:baseUrl,
        method:'GET',
        success:function (response) {
            for(let customer of response){
                const row ="<tr><td>"+customer.id+"</td><td>"+customer.name+"</td><td>"+customer.address+"</td></tr>"
                $('#customer-list').append(row)
            }

        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}

function clearCustomer(){
    $('#id').val('')
    $('#name').val('')
    $('#address').val('')
}