//node.js 的檔案系統，能夠幫助存取、讀取檔案
const fs = require("fs")
const path = require("path")
const inquirer = require("inquirer")

const configFileName = "config.js"
const configFile = path.join(__dirname, `./${configFileName}`)
// const envFile = path.join('src', 'assets', 'env', `./environment.json`)

function main() {
  const config = require(configFile)
  const environmentList = Object.keys(config)

  if (!environmentList.length) {
    console.log(`未在${configFileName}取得環境清單`)
    return
  }

  // 選擇環境
  inquirer
    .prompt([
      {
        type: "list",
        name: "environment",
        message: "請選擇要產生的環境json檔:",
        choices: environmentList
      }
    ])
    .then((answers) => {
      const selectedEnvironment = answers.environment
      const envData = config[selectedEnvironment]
      writeJSON(envData)
    })
}

//寫入以上 json 文件選項
function writeJSON(envData) {

  // convert JSON object to string
  const data = JSON.stringify(envData);

  // write JSON string to a file
  fs.writeFile('environment.json', data, (err) => {
    if (err) {
      throw err;
    }
    console.log('JSON data is saved.');
  });
}

main();
