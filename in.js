function greeting(name)
{
    alert("Hello" + name)
}
function processUserInput(callback)
{
    var name=prompt("Enter the name")
    callback(name)
}
processUserInput(greeting);