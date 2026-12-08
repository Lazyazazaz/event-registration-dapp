# Децентрализованная система регистрации участников мероприятия

Итоговый проект по дисциплине «Основы технологии блокчейн» (УрФУ).

Веб-приложение позволяет зарегистрировать адрес кошелька на студенческий семинар, проверить статус регистрации и узнать количество участников. Данные хранятся в смарт-контракте Ethereum. Повторная регистрация с одного адреса запрещена.

## Функциональность

- Подключение кошелька MetaMask.
- Регистрация участника с подтверждением транзакции.
- Просмотр статуса регистрации подключённого адреса и количества участников.
- Создание события `ParticipantRegistered` при успешной регистрации.
- Отображение ожидания, успеха и ошибки транзакции.

## Технологии

Solidity, Hardhat 3, Rocketh, Scaffold-ETH-2, Next.js, TypeScript, MetaMask, Mocha и Chai.

## Запуск

Необходимы Node.js, Yarn и MetaMask. Команды ниже предназначены для Windows (в других ОС вместо `yarn.cmd` используется `yarn`).

```cmd
git clone https://github.com/Lazyazazaz/event-registration-dapp.git
cd event-registration-dapp
yarn.cmd install
```

В первом терминале запустить локальную сеть и оставить её работающей:

```cmd
yarn.cmd chain
```

Во втором терминале, в корне проекта, развернуть контракты:

```cmd
yarn.cmd deploy
```

В третьем терминале, в корне проекта, запустить веб-интерфейс:

```cmd
yarn.cmd start
```

Открыть http://localhost:3000. Страница регистрации доступна по адресу http://localhost:3000/register.

Для подключения MetaMask использовать локальную сеть Hardhat:

- RPC: `http://127.0.0.1:8545`
- Chain ID: `31337`
- Символ валюты: `ETH`

Использовать тестовый аккаунт Hardhat. Тестовые ключи предназначены только для локальной сети. Не переводить на эти адреса реальные средства. После перезапуска локальной сети при ошибке nonce может потребоваться очистить локальные данные активности и nonce в MetaMask для сети Hardhat.

## Автоматические тесты

Из корня проекта:

```cmd
cd packages\hardhat
yarn.cmd hardhat test test/EventRegistration.test.ts --network hardhat
```

Проверяются успешная регистрация, событие `ParticipantRegistered` и запрет повторной регистрации. При выполнении проекта все три теста пройдены (`3 passing`).

## Основные файлы

- `packages/hardhat/contracts/EventRegistration.sol` — смарт-контракт.
- `packages/hardhat/deploy/01_deploy_registration.ts` — скрипт развёртывания.
- `packages/hardhat/test/EventRegistration.test.ts` — автоматические тесты.
- `packages/nextjs/app/page.tsx` — страница чтения данных.
- `packages/nextjs/app/register/page.tsx` — страница регистрации.

Файл `packages/nextjs/contracts/deployedContracts.ts` формируется при развёртывании. Выполните `yarn.cmd deploy` перед запуском интерфейса.

Проект рассчитан на одно мероприятие. Уникальность регистрации обеспечивается на уровне адреса кошелька, а не физического лица.

Основа проекта — [Scaffold-ETH-2](https://github.com/scaffold-eth/scaffold-eth-2).
