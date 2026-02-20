const baseUrl = "http://localhost:8080/api/v1/item";

$(document).ready(function () {
    getAllItem()
})

function saveItem() {
    // const id=$('#id').val()
    const name=$('#name').val()
    const qty=$('#qty').val()
    const price=$('#price').val()
    $.ajax({
        url:baseUrl,
        method:'POST',
        contentType:'application/json',
        data:JSON.stringify({
            // "id":id,
            "name":name,
            "qty":qty,
            "price":price
        }),
        success:function (response) {
            console.log(response.status)
            console.log(response.message)
            getAllItem()
            clearItem()
            alert(response.message)
        },
        error: function(error) {
            const msg = error.responseJSON?.message || "Something went wrong";
            const stts = error.responseJSON?.status
            console.log(stts);
            console.log(msg);
            alert(msg);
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
            console.log(response.status)
            console.log(response.message)
            getAllItem()
            clearItem()
            alert(response.message)
        },
        error: function(error) {
            const msg = error.responseJSON?.message || "Something went wrong";
            const stts = error.responseJSON?.status
            console.log(stts);
            console.log(msg);
            alert(msg);
        }
    })
}
function deleteItem() {
    const id=$('#id').val()
    $.ajax({
        url:baseUrl + '/'+id,
        method:'DELETE',
        success:function (response) {
            console.log(response.status)
            console.log(response.message)
            getAllItem()
            clearItem()
            alert(response.message)
        },
        error: function(error) {
            const msg = error.responseJSON?.message || "Something went wrong";
            const stts = error.responseJSON?.status
            console.log(stts);
            console.log(msg);
            alert(msg);
        }
    })
}
function getAllItem() {
    $('#item-list').empty()

    $.ajax({
        url:baseUrl,
        method:'GET',
        success:function (response) {
            for(let item of response.data){
                const row ="<tr><td>"+item.id+"</td><td>"+item.name+"</td><td>"+item.qty+"</td><td>"+item.price+"</td></tr>"
                $('#item-list').append(row)
            }

            console.log(response.status)
            console.log(response.message)

        },
        error: function(error) {
            const msg = error.responseJSON?.message || "Something went wrong";
            const stts = error.responseJSON?.status
            console.log(stts);
            console.log(msg);
            alert(msg);
        }
    })
}

function clearItem(){
    $('#id').val('')
    $('#name').val('')
    $('#qty').val('')
    $('#price').val('')
}