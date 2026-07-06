import * as fs from 'fs';
import {forEach, some, toLower} from "lodash-es"

const jsonFilePath = './src/style/info.json';
const jsonData: any = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
console.log(jsonData);

function advancedToPascal(str: any) {
    return str.replace(/[-_ ](\w)/g, (_: any, char: any) =>
        char.toUpperCase()
    ).replace(/^\w/, (match: any) => match.toUpperCase());
}

let indexStr = '';

function createComponent(item: any, key: string) {
    const componentName = advancedToPascal(key);
    const data = `import {Icon, IconClsPrefix, IconProps} from "../Icon";
    import React, {FC} from "react";
    import classNames from "classnames";
    
    export const ${componentName}: FC<IconProps> = ({className, style,...rest}) => {
      return <Icon {...rest} className={classNames([\`${item.prefix}-${item.className}\`,className])} style={style}/>
    }
  `
    fs.mkdirSync(`./src/icons`, {recursive: true});
    fs.writeFileSync(`./src/icons/${componentName}.tsx`, data);
    // fs.appendFileSync(`./src/index.ts`, `export * from "./${componentName}";\n`);
    indexStr += `export * from "./icons/${componentName}";\n`
}

const icons: { name: string, item: any }[] = []

forEach(jsonData, (item, index) => {
    console.log(item, index);
    const componentName = advancedToPascal(item.className);
    if (!some(icons, (icon) => {
        return toLower(icon.name) === toLower(componentName)
    })) {
        icons.push({name: componentName, item})
    }
})

forEach(icons, (icon) => {
    createComponent(icon.item, icon.name)
})

fs.writeFileSync(`./src/index.ts`, indexStr);

function injectWoff2Base64() {
    const woff2Path = './src/style/lucide.woff2';
    const scssPath = './src/style/lucide.scss';
    const woff2Base64 = fs.readFileSync(woff2Path).toString('base64');
    const srcLine = `  src: url('data:application/x-font-woff2;charset=utf-8;base64,${woff2Base64}') format('woff2');`;
    const fontFamilyLine = '  font-family: "lucide";';
    const base64SrcPattern = /  src: url\('data:font\/woff2[^']*'\) format\('woff2'\);\n/;

    let scssContent = fs.readFileSync(scssPath, 'utf8');

    if (base64SrcPattern.test(scssContent)) {
        scssContent = scssContent.replace(base64SrcPattern, srcLine + '\n');
    } else if (scssContent.includes(fontFamilyLine)) {
        scssContent = scssContent.replace(fontFamilyLine, `${fontFamilyLine}\n${srcLine}`);
    }

    fs.writeFileSync(scssPath, scssContent);
}

injectWoff2Base64();
