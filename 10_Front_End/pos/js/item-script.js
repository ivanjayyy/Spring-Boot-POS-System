const baseUrl = "http://localhost:8080/api/v1/item";

$(document).ready(function () {
    getAllItem()
})

function saveItem() {
    const id=$('#id').val()
    const name=$('#name').val()
    const qty=$('#qty').val()
    const price=$('#price').val()
    $.ajax({
        url:baseUrl,
        method:'POST',
        contentType:'application/json',
        data:JSON.stringify({
            "id":id,
            "name":name,
            "qty":qty,
            "price":price
        }),
        success:function (response) {
            console.log(response)
            getAllItem()
            clearItem()
            alert("Item saved successfully!")
        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}
function updateItem(){
    const id=$('#id').val()
    const name=$('#name').val()
    const qty=$('#qty').val()
    const price=$('#price').val()
    $.ajax({
        url:baseUrl,
        method:'PUT',
        contentType:'application/json',
        data:JSON.stringify({
            "id":id,
            "name":name,
            "qty":qty,
            "price":price
        }),
        success:function (response) {
            console.log(response)
            getAllItem()
            clearItem()
            alert("Item updated successfully!")
        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}
function deleteItem() {
    const id=$('#id').val()
    $.ajax({
        url:baseUrl + '/'+id,
        method:'DELETE',
        success:function (response) {
            console.log(response)
            getAllItem()
            clearItem()
            alert("Item deleted successfully!")
        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}
function getAllItem() {
    $('#item-list').empty()

    $.ajax({
        url:baseUrl,
        method:'GET',
        success:function (response) {
            for(let item of response){
                const row ="<tr><td>"+item.id+"</td><td>"+item.name+"</td><td>"+item.qty+"</td><td>"+item.price+"</td></tr>"
                $('#item-list').append(row)
            }

        },
        error:function (error) {
            console.log(error)
            alert("Something went wrong!")
        }
    })
}

function clearItem(){
    $('#id').val('')
    $('#name').val('')
    $('#qty').val('')
    $('#price').val('')
}