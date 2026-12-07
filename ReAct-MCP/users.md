# JSONPlaceholder Users 数据总结

> 数据来源：https://jsonplaceholder.typicode.com/users
> 接口类型：REST / GET，返回 JSON 数组
> 记录总数：**10 位用户**（id 1–10）

## 一、数据结构概览

每条用户记录包含以下字段：

| 字段 | 说明 |
| --- | --- |
| `id` | 用户唯一标识（1–10） |
| `name` | 真实姓名 |
| `username` | 用户名（昵称，部分含 `.` 或 `_`） |
| `email` | 邮箱地址 |
| `address` | 地址对象：`street`、`suite`、`city`、`zipcode`、`geo`（`lat`/`lng`） |
| `phone` | 电话号码（格式不统一，部分含分机号） |
| `website` | 个人/公司网站域名 |
| `company` | 公司对象：`name`、`catchPhrase`（口号）、`bs`（业务描述） |

- 嵌套层级：`address.geo` 与 `company` 为二级对象。
- 数据为典型的**测试用假数据**，姓名与公司名均为随机造词，电话/邮箱格式混杂。

## 二、用户明细一览

| ID | 姓名 | 用户名 | 邮箱 | 城市 | 电话 | 网站 | 公司 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Leanne Graham | Bret | Sincere@april.biz | Gwenborough | 1-770-736-8031 x56442 | hildegard.org | Romaguera-Crona |
| 2 | Ervin Howell | Antonette | Shanna@melissa.tv | Wisokyburgh | 010-692-6593 x09125 | anastasia.net | Deckow-Crist |
| 3 | Clementine Bauch | Samantha | Nathan@yesenia.net | McKenziehaven | 1-463-123-4447 | ramiro.info | Romaguera-Jacobson |
| 4 | Patricia Lebsack | Karianne | Julianne.OConner@kory.org | South Elvis | 493-170-9623 x156 | kale.biz | Robel-Corkery |
| 5 | Chelsey Dietrich | Kamren | Lucio_Hettinger@annie.ca | Roscoeview | (254)954-1289 | demarco.info | Keebler LLC |
| 6 | Mrs. Dennis Schulist | Leopoldo_Corkery | Karley_Dach@jasper.info | South Christy | 1-477-935-8478 x6430 | ola.org | Considine-Lockman |
| 7 | Kurtis Weissnat | Elwyn.Skiles | Telly.Hoeger@billy.biz | Howemouth | 210.067.6132 | elvis.io | Johns Group |
| 8 | Nicholas Runolfsdottir V | Maxime_Nienow | Sherwood@rosamond.me | Aliyaview | 586.493.6943 x140 | jacynthe.com | Abernathy Group |
| 9 | Glenna Reichert | Delphine | Chaim_McDermott@dana.io | Bartholomebury | (775)976-6794 x41206 | conrad.com | Yost and Sons |
| 10 | Clementina DuBuque | Moriah.Stanton | Rey.Padberg@karina.biz | Lebsackbury | 024-648-3804 | ambrose.net | Hoeger LLC |

## 三、地址与地理坐标

| ID | 街道 | 门牌/房号 | 城市 | 邮编 | 纬度 | 经度 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Kulas Light | Apt. 556 | Gwenborough | 92998-3874 | -37.3159 | 81.1496 |
| 2 | Victor Plains | Suite 879 | Wisokyburgh | 90566-7771 | -43.9509 | -34.4618 |
| 3 | Douglas Extension | Suite 847 | McKenziehaven | 59590-4157 | -68.6102 | -47.0653 |
| 4 | Hoeger Mall | Apt. 692 | South Elvis | 53919-4257 | 29.4572 | -164.2990 |
| 5 | Skiles Walks | Suite 351 | Roscoeview | 33263 | -31.8129 | 62.5342 |
| 6 | Norberto Crossing | Apt. 950 | South Christy | 23505-1337 | -71.4197 | 71.7478 |
| 7 | Rex Trail | Suite 280 | Howemouth | 58804-1099 | 24.8918 | 21.8984 |
| 8 | Ellsworth Summit | Suite 729 | Aliyaview | 45169 | -14.3990 | -120.7677 |
| 9 | Dayna Park | Suite 449 | Bartholomebury | 76495-3109 | 24.6463 | -168.8889 |
| 10 | Kattie Turnpike | Suite 198 | Lebsackbury | 31428-2261 | -38.2386 | 57.2232 |

## 四、公司信息

| ID | 公司名称 | 口号（catchPhrase） | 业务方向（bs） |
| --- | --- | --- | --- |
| 1 | Romaguera-Crona | Multi-layered client-server neural-net | harness real-time e-markets |
| 2 | Deckow-Crist | Proactive didactic contingency | synergize scalable supply-chains |
| 3 | Romaguera-Jacobson | Face to face bifurcated interface | e-enable strategic applications |
| 4 | Robel-Corkery | Multi-tiered zero tolerance productivity | transition cutting-edge web services |
| 5 | Keebler LLC | User-centric fault-tolerant solution | revolutionize end-to-end systems |
| 6 | Considine-Lockman | Synchronised bottom-line interface | e-enable innovative applications |
| 7 | Johns Group | Configurable multimedia task-force | generate enterprise e-tailers |
| 8 | Abernathy Group | Implemented secondary concept | e-enable extensible e-tailers |
| 9 | Yost and Sons | Switchable contextually-based project | aggregate real-time technologies |
| 10 | Hoeger LLC | Centralized empowering task-force | target end-to-end models |

## 五、要点总结

1. **规模与主键**：共 10 条记录，`id` 连续，从 1 到 10，可直接作为主键关联 `/posts`、`/todos` 等其他资源。
2. **字段完整性**：所有用户均具备 name / username / email / address / phone / website / company，无空值，适合作为前端演示与测试数据。
3. **地址特征**：城市名均为虚构词，邮编部分带 `-xxxx` 扩展码（如 `92998-3874`），部分为纯数字（如 `33263`）；经纬度全球分布，含负值。
4. **联系方式格式不统一**：电话有 `1-770-... x56442`、`(254)954-1289`、`210.067.6132` 等多种写法，做解析时需注意；邮箱大小写混用（如 `Julianne.OConner@kory.org`）。
5. **用户名规律**：包含 `Bret`、`Samantha` 这类纯字母，也有 `Elwyn.Skiles`、`Leopoldo_Corkery`、`Moriah.Stanton` 这类分隔符格式，`Mrs. Dennis Schulist` 为带称谓的姓名。
6. **公司字段用途**：`catchPhrase` 与 `bs` 是占位营销语，可用于卡片、表格中的副标题展示。

## 六、典型用法示例

```bash
# 获取全部用户
curl https://jsonplaceholder.typicode.com/users

# 获取单个用户
curl https://jsonplaceholder.typicode.com/users/1

# 按用户名筛选（前端）
fetch('https://jsonplaceholder.typicode.com/users')
  .then(r => r.json())
  .then(users => users.filter(u => u.username.includes('.')));
```

---
*文档由抓取脚本自动整理生成，数据快照以本次抓取时间为准。*
