
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model ModulSistem
 * 
 */
export type ModulSistem = $Result.DefaultSelection<Prisma.$ModulSistemPayload>
/**
 * Model PanitiaSafariDaerah
 * 
 */
export type PanitiaSafariDaerah = $Result.DefaultSelection<Prisma.$PanitiaSafariDaerahPayload>
/**
 * Model Basecamp
 * 
 */
export type Basecamp = $Result.DefaultSelection<Prisma.$BasecampPayload>
/**
 * Model DelegasiSafariRamadan
 * 
 */
export type DelegasiSafariRamadan = $Result.DefaultSelection<Prisma.$DelegasiSafariRamadanPayload>
/**
 * Model Akun
 * 
 */
export type Akun = $Result.DefaultSelection<Prisma.$AkunPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>
/**
 * Model JurnalHarianSafariRamadan
 * 
 */
export type JurnalHarianSafariRamadan = $Result.DefaultSelection<Prisma.$JurnalHarianSafariRamadanPayload>
/**
 * Model LaporanSafariI
 * 
 */
export type LaporanSafariI = $Result.DefaultSelection<Prisma.$LaporanSafariIPayload>
/**
 * Model LaporanSafariII
 * 
 */
export type LaporanSafariII = $Result.DefaultSelection<Prisma.$LaporanSafariIIPayload>
/**
 * Model LaporanSafariIII
 * 
 */
export type LaporanSafariIII = $Result.DefaultSelection<Prisma.$LaporanSafariIIIPayload>
/**
 * Model LaporanSafariIV
 * 
 */
export type LaporanSafariIV = $Result.DefaultSelection<Prisma.$LaporanSafariIVPayload>
/**
 * Model LaporanSafariV
 * 
 */
export type LaporanSafariV = $Result.DefaultSelection<Prisma.$LaporanSafariVPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const TingkatKepengurusan: {
  PP: 'PP',
  BIDANG_PP: 'BIDANG_PP',
  PW: 'PW',
  PC: 'PC'
};

export type TingkatKepengurusan = (typeof TingkatKepengurusan)[keyof typeof TingkatKepengurusan]


export const JenisAkun: {
  OWNER: 'OWNER',
  ADMIN_SEKRETARIAT: 'ADMIN_SEKRETARIAT',
  ADMIN_SAFARI_RAMADAN: 'ADMIN_SAFARI_RAMADAN',
  PANITIA_SAFARI_DAERAH: 'PANITIA_SAFARI_DAERAH'
};

export type JenisAkun = (typeof JenisAkun)[keyof typeof JenisAkun]


export const JenisPondok: {
  INDUK: 'INDUK',
  UNIT: 'UNIT'
};

export type JenisPondok = (typeof JenisPondok)[keyof typeof JenisPondok]


export const StatusBasecamp: {
  AKTIF: 'AKTIF',
  TIDAK_AKTIF: 'TIDAK_AKTIF',
  DISELESAI: 'DISELESAI'
};

export type StatusBasecamp = (typeof StatusBasecamp)[keyof typeof StatusBasecamp]


export const StatusLaporanSafari: {
  DRAFT: 'DRAFT',
  DIKIRIM: 'DIKIRIM',
  DITERIMA: 'DITERIMA',
  DITOLAK: 'DITOLAK'
};

export type StatusLaporanSafari = (typeof StatusLaporanSafari)[keyof typeof StatusLaporanSafari]

}

export type TingkatKepengurusan = $Enums.TingkatKepengurusan

export const TingkatKepengurusan: typeof $Enums.TingkatKepengurusan

export type JenisAkun = $Enums.JenisAkun

export const JenisAkun: typeof $Enums.JenisAkun

export type JenisPondok = $Enums.JenisPondok

export const JenisPondok: typeof $Enums.JenisPondok

export type StatusBasecamp = $Enums.StatusBasecamp

export const StatusBasecamp: typeof $Enums.StatusBasecamp

export type StatusLaporanSafari = $Enums.StatusLaporanSafari

export const StatusLaporanSafari: typeof $Enums.StatusLaporanSafari

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more ModulSistems
 * const modulSistems = await prisma.modulSistem.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more ModulSistems
   * const modulSistems = await prisma.modulSistem.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.modulSistem`: Exposes CRUD operations for the **ModulSistem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ModulSistems
    * const modulSistems = await prisma.modulSistem.findMany()
    * ```
    */
  get modulSistem(): Prisma.ModulSistemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.panitiaSafariDaerah`: Exposes CRUD operations for the **PanitiaSafariDaerah** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PanitiaSafariDaerahs
    * const panitiaSafariDaerahs = await prisma.panitiaSafariDaerah.findMany()
    * ```
    */
  get panitiaSafariDaerah(): Prisma.PanitiaSafariDaerahDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.basecamp`: Exposes CRUD operations for the **Basecamp** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Basecamps
    * const basecamps = await prisma.basecamp.findMany()
    * ```
    */
  get basecamp(): Prisma.BasecampDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.delegasiSafariRamadan`: Exposes CRUD operations for the **DelegasiSafariRamadan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DelegasiSafariRamadans
    * const delegasiSafariRamadans = await prisma.delegasiSafariRamadan.findMany()
    * ```
    */
  get delegasiSafariRamadan(): Prisma.DelegasiSafariRamadanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.akun`: Exposes CRUD operations for the **Akun** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Akuns
    * const akuns = await prisma.akun.findMany()
    * ```
    */
  get akun(): Prisma.AkunDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.jurnalHarianSafariRamadan`: Exposes CRUD operations for the **JurnalHarianSafariRamadan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more JurnalHarianSafariRamadans
    * const jurnalHarianSafariRamadans = await prisma.jurnalHarianSafariRamadan.findMany()
    * ```
    */
  get jurnalHarianSafariRamadan(): Prisma.JurnalHarianSafariRamadanDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.laporanSafariI`: Exposes CRUD operations for the **LaporanSafariI** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LaporanSafariIS
    * const laporanSafariIS = await prisma.laporanSafariI.findMany()
    * ```
    */
  get laporanSafariI(): Prisma.LaporanSafariIDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.laporanSafariII`: Exposes CRUD operations for the **LaporanSafariII** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LaporanSafariIIS
    * const laporanSafariIIS = await prisma.laporanSafariII.findMany()
    * ```
    */
  get laporanSafariII(): Prisma.LaporanSafariIIDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.laporanSafariIII`: Exposes CRUD operations for the **LaporanSafariIII** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LaporanSafariIIIS
    * const laporanSafariIIIS = await prisma.laporanSafariIII.findMany()
    * ```
    */
  get laporanSafariIII(): Prisma.LaporanSafariIIIDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.laporanSafariIV`: Exposes CRUD operations for the **LaporanSafariIV** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LaporanSafariIVS
    * const laporanSafariIVS = await prisma.laporanSafariIV.findMany()
    * ```
    */
  get laporanSafariIV(): Prisma.LaporanSafariIVDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.laporanSafariV`: Exposes CRUD operations for the **LaporanSafariV** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LaporanSafariVS
    * const laporanSafariVS = await prisma.laporanSafariV.findMany()
    * ```
    */
  get laporanSafariV(): Prisma.LaporanSafariVDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.3
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    ModulSistem: 'ModulSistem',
    PanitiaSafariDaerah: 'PanitiaSafariDaerah',
    Basecamp: 'Basecamp',
    DelegasiSafariRamadan: 'DelegasiSafariRamadan',
    Akun: 'Akun',
    AuditLog: 'AuditLog',
    JurnalHarianSafariRamadan: 'JurnalHarianSafariRamadan',
    LaporanSafariI: 'LaporanSafariI',
    LaporanSafariII: 'LaporanSafariII',
    LaporanSafariIII: 'LaporanSafariIII',
    LaporanSafariIV: 'LaporanSafariIV',
    LaporanSafariV: 'LaporanSafariV'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "modulSistem" | "panitiaSafariDaerah" | "basecamp" | "delegasiSafariRamadan" | "akun" | "auditLog" | "jurnalHarianSafariRamadan" | "laporanSafariI" | "laporanSafariII" | "laporanSafariIII" | "laporanSafariIV" | "laporanSafariV"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      ModulSistem: {
        payload: Prisma.$ModulSistemPayload<ExtArgs>
        fields: Prisma.ModulSistemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ModulSistemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ModulSistemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>
          }
          findFirst: {
            args: Prisma.ModulSistemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ModulSistemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>
          }
          findMany: {
            args: Prisma.ModulSistemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>[]
          }
          create: {
            args: Prisma.ModulSistemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>
          }
          createMany: {
            args: Prisma.ModulSistemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ModulSistemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>[]
          }
          delete: {
            args: Prisma.ModulSistemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>
          }
          update: {
            args: Prisma.ModulSistemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>
          }
          deleteMany: {
            args: Prisma.ModulSistemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ModulSistemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ModulSistemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>[]
          }
          upsert: {
            args: Prisma.ModulSistemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ModulSistemPayload>
          }
          aggregate: {
            args: Prisma.ModulSistemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateModulSistem>
          }
          groupBy: {
            args: Prisma.ModulSistemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ModulSistemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ModulSistemCountArgs<ExtArgs>
            result: $Utils.Optional<ModulSistemCountAggregateOutputType> | number
          }
        }
      }
      PanitiaSafariDaerah: {
        payload: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
        fields: Prisma.PanitiaSafariDaerahFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PanitiaSafariDaerahFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PanitiaSafariDaerahFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>
          }
          findFirst: {
            args: Prisma.PanitiaSafariDaerahFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PanitiaSafariDaerahFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>
          }
          findMany: {
            args: Prisma.PanitiaSafariDaerahFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>[]
          }
          create: {
            args: Prisma.PanitiaSafariDaerahCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>
          }
          createMany: {
            args: Prisma.PanitiaSafariDaerahCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PanitiaSafariDaerahCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>[]
          }
          delete: {
            args: Prisma.PanitiaSafariDaerahDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>
          }
          update: {
            args: Prisma.PanitiaSafariDaerahUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>
          }
          deleteMany: {
            args: Prisma.PanitiaSafariDaerahDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PanitiaSafariDaerahUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PanitiaSafariDaerahUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>[]
          }
          upsert: {
            args: Prisma.PanitiaSafariDaerahUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PanitiaSafariDaerahPayload>
          }
          aggregate: {
            args: Prisma.PanitiaSafariDaerahAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePanitiaSafariDaerah>
          }
          groupBy: {
            args: Prisma.PanitiaSafariDaerahGroupByArgs<ExtArgs>
            result: $Utils.Optional<PanitiaSafariDaerahGroupByOutputType>[]
          }
          count: {
            args: Prisma.PanitiaSafariDaerahCountArgs<ExtArgs>
            result: $Utils.Optional<PanitiaSafariDaerahCountAggregateOutputType> | number
          }
        }
      }
      Basecamp: {
        payload: Prisma.$BasecampPayload<ExtArgs>
        fields: Prisma.BasecampFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BasecampFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BasecampFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>
          }
          findFirst: {
            args: Prisma.BasecampFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BasecampFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>
          }
          findMany: {
            args: Prisma.BasecampFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>[]
          }
          create: {
            args: Prisma.BasecampCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>
          }
          createMany: {
            args: Prisma.BasecampCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BasecampCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>[]
          }
          delete: {
            args: Prisma.BasecampDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>
          }
          update: {
            args: Prisma.BasecampUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>
          }
          deleteMany: {
            args: Prisma.BasecampDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BasecampUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BasecampUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>[]
          }
          upsert: {
            args: Prisma.BasecampUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BasecampPayload>
          }
          aggregate: {
            args: Prisma.BasecampAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBasecamp>
          }
          groupBy: {
            args: Prisma.BasecampGroupByArgs<ExtArgs>
            result: $Utils.Optional<BasecampGroupByOutputType>[]
          }
          count: {
            args: Prisma.BasecampCountArgs<ExtArgs>
            result: $Utils.Optional<BasecampCountAggregateOutputType> | number
          }
        }
      }
      DelegasiSafariRamadan: {
        payload: Prisma.$DelegasiSafariRamadanPayload<ExtArgs>
        fields: Prisma.DelegasiSafariRamadanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DelegasiSafariRamadanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DelegasiSafariRamadanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>
          }
          findFirst: {
            args: Prisma.DelegasiSafariRamadanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DelegasiSafariRamadanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>
          }
          findMany: {
            args: Prisma.DelegasiSafariRamadanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>[]
          }
          create: {
            args: Prisma.DelegasiSafariRamadanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>
          }
          createMany: {
            args: Prisma.DelegasiSafariRamadanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DelegasiSafariRamadanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>[]
          }
          delete: {
            args: Prisma.DelegasiSafariRamadanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>
          }
          update: {
            args: Prisma.DelegasiSafariRamadanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>
          }
          deleteMany: {
            args: Prisma.DelegasiSafariRamadanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DelegasiSafariRamadanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DelegasiSafariRamadanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>[]
          }
          upsert: {
            args: Prisma.DelegasiSafariRamadanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DelegasiSafariRamadanPayload>
          }
          aggregate: {
            args: Prisma.DelegasiSafariRamadanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDelegasiSafariRamadan>
          }
          groupBy: {
            args: Prisma.DelegasiSafariRamadanGroupByArgs<ExtArgs>
            result: $Utils.Optional<DelegasiSafariRamadanGroupByOutputType>[]
          }
          count: {
            args: Prisma.DelegasiSafariRamadanCountArgs<ExtArgs>
            result: $Utils.Optional<DelegasiSafariRamadanCountAggregateOutputType> | number
          }
        }
      }
      Akun: {
        payload: Prisma.$AkunPayload<ExtArgs>
        fields: Prisma.AkunFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AkunFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AkunFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          findFirst: {
            args: Prisma.AkunFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AkunFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          findMany: {
            args: Prisma.AkunFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>[]
          }
          create: {
            args: Prisma.AkunCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          createMany: {
            args: Prisma.AkunCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AkunCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>[]
          }
          delete: {
            args: Prisma.AkunDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          update: {
            args: Prisma.AkunUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          deleteMany: {
            args: Prisma.AkunDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AkunUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AkunUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>[]
          }
          upsert: {
            args: Prisma.AkunUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AkunPayload>
          }
          aggregate: {
            args: Prisma.AkunAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAkun>
          }
          groupBy: {
            args: Prisma.AkunGroupByArgs<ExtArgs>
            result: $Utils.Optional<AkunGroupByOutputType>[]
          }
          count: {
            args: Prisma.AkunCountArgs<ExtArgs>
            result: $Utils.Optional<AkunCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
      JurnalHarianSafariRamadan: {
        payload: Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>
        fields: Prisma.JurnalHarianSafariRamadanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.JurnalHarianSafariRamadanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.JurnalHarianSafariRamadanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>
          }
          findFirst: {
            args: Prisma.JurnalHarianSafariRamadanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.JurnalHarianSafariRamadanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>
          }
          findMany: {
            args: Prisma.JurnalHarianSafariRamadanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>[]
          }
          create: {
            args: Prisma.JurnalHarianSafariRamadanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>
          }
          createMany: {
            args: Prisma.JurnalHarianSafariRamadanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.JurnalHarianSafariRamadanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>[]
          }
          delete: {
            args: Prisma.JurnalHarianSafariRamadanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>
          }
          update: {
            args: Prisma.JurnalHarianSafariRamadanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>
          }
          deleteMany: {
            args: Prisma.JurnalHarianSafariRamadanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.JurnalHarianSafariRamadanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.JurnalHarianSafariRamadanUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>[]
          }
          upsert: {
            args: Prisma.JurnalHarianSafariRamadanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$JurnalHarianSafariRamadanPayload>
          }
          aggregate: {
            args: Prisma.JurnalHarianSafariRamadanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJurnalHarianSafariRamadan>
          }
          groupBy: {
            args: Prisma.JurnalHarianSafariRamadanGroupByArgs<ExtArgs>
            result: $Utils.Optional<JurnalHarianSafariRamadanGroupByOutputType>[]
          }
          count: {
            args: Prisma.JurnalHarianSafariRamadanCountArgs<ExtArgs>
            result: $Utils.Optional<JurnalHarianSafariRamadanCountAggregateOutputType> | number
          }
        }
      }
      LaporanSafariI: {
        payload: Prisma.$LaporanSafariIPayload<ExtArgs>
        fields: Prisma.LaporanSafariIFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LaporanSafariIFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LaporanSafariIFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>
          }
          findFirst: {
            args: Prisma.LaporanSafariIFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LaporanSafariIFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>
          }
          findMany: {
            args: Prisma.LaporanSafariIFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>[]
          }
          create: {
            args: Prisma.LaporanSafariICreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>
          }
          createMany: {
            args: Prisma.LaporanSafariICreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LaporanSafariICreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>[]
          }
          delete: {
            args: Prisma.LaporanSafariIDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>
          }
          update: {
            args: Prisma.LaporanSafariIUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>
          }
          deleteMany: {
            args: Prisma.LaporanSafariIDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LaporanSafariIUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LaporanSafariIUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>[]
          }
          upsert: {
            args: Prisma.LaporanSafariIUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIPayload>
          }
          aggregate: {
            args: Prisma.LaporanSafariIAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLaporanSafariI>
          }
          groupBy: {
            args: Prisma.LaporanSafariIGroupByArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIGroupByOutputType>[]
          }
          count: {
            args: Prisma.LaporanSafariICountArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariICountAggregateOutputType> | number
          }
        }
      }
      LaporanSafariII: {
        payload: Prisma.$LaporanSafariIIPayload<ExtArgs>
        fields: Prisma.LaporanSafariIIFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LaporanSafariIIFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LaporanSafariIIFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>
          }
          findFirst: {
            args: Prisma.LaporanSafariIIFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LaporanSafariIIFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>
          }
          findMany: {
            args: Prisma.LaporanSafariIIFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>[]
          }
          create: {
            args: Prisma.LaporanSafariIICreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>
          }
          createMany: {
            args: Prisma.LaporanSafariIICreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LaporanSafariIICreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>[]
          }
          delete: {
            args: Prisma.LaporanSafariIIDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>
          }
          update: {
            args: Prisma.LaporanSafariIIUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>
          }
          deleteMany: {
            args: Prisma.LaporanSafariIIDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LaporanSafariIIUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LaporanSafariIIUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>[]
          }
          upsert: {
            args: Prisma.LaporanSafariIIUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIPayload>
          }
          aggregate: {
            args: Prisma.LaporanSafariIIAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLaporanSafariII>
          }
          groupBy: {
            args: Prisma.LaporanSafariIIGroupByArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIIGroupByOutputType>[]
          }
          count: {
            args: Prisma.LaporanSafariIICountArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIICountAggregateOutputType> | number
          }
        }
      }
      LaporanSafariIII: {
        payload: Prisma.$LaporanSafariIIIPayload<ExtArgs>
        fields: Prisma.LaporanSafariIIIFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LaporanSafariIIIFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LaporanSafariIIIFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>
          }
          findFirst: {
            args: Prisma.LaporanSafariIIIFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LaporanSafariIIIFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>
          }
          findMany: {
            args: Prisma.LaporanSafariIIIFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>[]
          }
          create: {
            args: Prisma.LaporanSafariIIICreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>
          }
          createMany: {
            args: Prisma.LaporanSafariIIICreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LaporanSafariIIICreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>[]
          }
          delete: {
            args: Prisma.LaporanSafariIIIDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>
          }
          update: {
            args: Prisma.LaporanSafariIIIUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>
          }
          deleteMany: {
            args: Prisma.LaporanSafariIIIDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LaporanSafariIIIUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LaporanSafariIIIUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>[]
          }
          upsert: {
            args: Prisma.LaporanSafariIIIUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIIIPayload>
          }
          aggregate: {
            args: Prisma.LaporanSafariIIIAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLaporanSafariIII>
          }
          groupBy: {
            args: Prisma.LaporanSafariIIIGroupByArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIIIGroupByOutputType>[]
          }
          count: {
            args: Prisma.LaporanSafariIIICountArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIIICountAggregateOutputType> | number
          }
        }
      }
      LaporanSafariIV: {
        payload: Prisma.$LaporanSafariIVPayload<ExtArgs>
        fields: Prisma.LaporanSafariIVFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LaporanSafariIVFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LaporanSafariIVFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>
          }
          findFirst: {
            args: Prisma.LaporanSafariIVFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LaporanSafariIVFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>
          }
          findMany: {
            args: Prisma.LaporanSafariIVFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>[]
          }
          create: {
            args: Prisma.LaporanSafariIVCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>
          }
          createMany: {
            args: Prisma.LaporanSafariIVCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LaporanSafariIVCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>[]
          }
          delete: {
            args: Prisma.LaporanSafariIVDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>
          }
          update: {
            args: Prisma.LaporanSafariIVUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>
          }
          deleteMany: {
            args: Prisma.LaporanSafariIVDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LaporanSafariIVUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LaporanSafariIVUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>[]
          }
          upsert: {
            args: Prisma.LaporanSafariIVUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariIVPayload>
          }
          aggregate: {
            args: Prisma.LaporanSafariIVAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLaporanSafariIV>
          }
          groupBy: {
            args: Prisma.LaporanSafariIVGroupByArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIVGroupByOutputType>[]
          }
          count: {
            args: Prisma.LaporanSafariIVCountArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariIVCountAggregateOutputType> | number
          }
        }
      }
      LaporanSafariV: {
        payload: Prisma.$LaporanSafariVPayload<ExtArgs>
        fields: Prisma.LaporanSafariVFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LaporanSafariVFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LaporanSafariVFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>
          }
          findFirst: {
            args: Prisma.LaporanSafariVFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LaporanSafariVFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>
          }
          findMany: {
            args: Prisma.LaporanSafariVFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>[]
          }
          create: {
            args: Prisma.LaporanSafariVCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>
          }
          createMany: {
            args: Prisma.LaporanSafariVCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LaporanSafariVCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>[]
          }
          delete: {
            args: Prisma.LaporanSafariVDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>
          }
          update: {
            args: Prisma.LaporanSafariVUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>
          }
          deleteMany: {
            args: Prisma.LaporanSafariVDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LaporanSafariVUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.LaporanSafariVUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>[]
          }
          upsert: {
            args: Prisma.LaporanSafariVUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LaporanSafariVPayload>
          }
          aggregate: {
            args: Prisma.LaporanSafariVAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLaporanSafariV>
          }
          groupBy: {
            args: Prisma.LaporanSafariVGroupByArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariVGroupByOutputType>[]
          }
          count: {
            args: Prisma.LaporanSafariVCountArgs<ExtArgs>
            result: $Utils.Optional<LaporanSafariVCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    modulSistem?: ModulSistemOmit
    panitiaSafariDaerah?: PanitiaSafariDaerahOmit
    basecamp?: BasecampOmit
    delegasiSafariRamadan?: DelegasiSafariRamadanOmit
    akun?: AkunOmit
    auditLog?: AuditLogOmit
    jurnalHarianSafariRamadan?: JurnalHarianSafariRamadanOmit
    laporanSafariI?: LaporanSafariIOmit
    laporanSafariII?: LaporanSafariIIOmit
    laporanSafariIII?: LaporanSafariIIIOmit
    laporanSafariIV?: LaporanSafariIVOmit
    laporanSafariV?: LaporanSafariVOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ModulSistemCountOutputType
   */

  export type ModulSistemCountOutputType = {
    children: number
  }

  export type ModulSistemCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    children?: boolean | ModulSistemCountOutputTypeCountChildrenArgs
  }

  // Custom InputTypes
  /**
   * ModulSistemCountOutputType without action
   */
  export type ModulSistemCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistemCountOutputType
     */
    select?: ModulSistemCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ModulSistemCountOutputType without action
   */
  export type ModulSistemCountOutputTypeCountChildrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ModulSistemWhereInput
  }


  /**
   * Count Type PanitiaSafariDaerahCountOutputType
   */

  export type PanitiaSafariDaerahCountOutputType = {
    children: number
    delegasi: number
    laporanI: number
    laporanII: number
    laporanIII: number
    laporanIV: number
    laporanV: number
    akun: number
    basecamp: number
  }

  export type PanitiaSafariDaerahCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    children?: boolean | PanitiaSafariDaerahCountOutputTypeCountChildrenArgs
    delegasi?: boolean | PanitiaSafariDaerahCountOutputTypeCountDelegasiArgs
    laporanI?: boolean | PanitiaSafariDaerahCountOutputTypeCountLaporanIArgs
    laporanII?: boolean | PanitiaSafariDaerahCountOutputTypeCountLaporanIIArgs
    laporanIII?: boolean | PanitiaSafariDaerahCountOutputTypeCountLaporanIIIArgs
    laporanIV?: boolean | PanitiaSafariDaerahCountOutputTypeCountLaporanIVArgs
    laporanV?: boolean | PanitiaSafariDaerahCountOutputTypeCountLaporanVArgs
    akun?: boolean | PanitiaSafariDaerahCountOutputTypeCountAkunArgs
    basecamp?: boolean | PanitiaSafariDaerahCountOutputTypeCountBasecampArgs
  }

  // Custom InputTypes
  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerahCountOutputType
     */
    select?: PanitiaSafariDaerahCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountChildrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PanitiaSafariDaerahWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountDelegasiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DelegasiSafariRamadanWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountLaporanIArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountLaporanIIArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIIWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountLaporanIIIArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIIIWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountLaporanIVArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIVWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountLaporanVArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariVWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountAkunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AkunWhereInput
  }

  /**
   * PanitiaSafariDaerahCountOutputType without action
   */
  export type PanitiaSafariDaerahCountOutputTypeCountBasecampArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BasecampWhereInput
  }


  /**
   * Models
   */

  /**
   * Model ModulSistem
   */

  export type AggregateModulSistem = {
    _count: ModulSistemCountAggregateOutputType | null
    _avg: ModulSistemAvgAggregateOutputType | null
    _sum: ModulSistemSumAggregateOutputType | null
    _min: ModulSistemMinAggregateOutputType | null
    _max: ModulSistemMaxAggregateOutputType | null
  }

  export type ModulSistemAvgAggregateOutputType = {
    urutan: number | null
  }

  export type ModulSistemSumAggregateOutputType = {
    urutan: number | null
  }

  export type ModulSistemMinAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    parentId: string | null
    urutan: number | null
    route: string | null
    iconKey: string | null
    deskripsi: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ModulSistemMaxAggregateOutputType = {
    id: string | null
    kode: string | null
    nama: string | null
    parentId: string | null
    urutan: number | null
    route: string | null
    iconKey: string | null
    deskripsi: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ModulSistemCountAggregateOutputType = {
    id: number
    kode: number
    nama: number
    parentId: number
    urutan: number
    route: number
    iconKey: number
    deskripsi: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ModulSistemAvgAggregateInputType = {
    urutan?: true
  }

  export type ModulSistemSumAggregateInputType = {
    urutan?: true
  }

  export type ModulSistemMinAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    parentId?: true
    urutan?: true
    route?: true
    iconKey?: true
    deskripsi?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ModulSistemMaxAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    parentId?: true
    urutan?: true
    route?: true
    iconKey?: true
    deskripsi?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ModulSistemCountAggregateInputType = {
    id?: true
    kode?: true
    nama?: true
    parentId?: true
    urutan?: true
    route?: true
    iconKey?: true
    deskripsi?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ModulSistemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ModulSistem to aggregate.
     */
    where?: ModulSistemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModulSistems to fetch.
     */
    orderBy?: ModulSistemOrderByWithRelationInput | ModulSistemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ModulSistemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModulSistems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModulSistems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ModulSistems
    **/
    _count?: true | ModulSistemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ModulSistemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ModulSistemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ModulSistemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ModulSistemMaxAggregateInputType
  }

  export type GetModulSistemAggregateType<T extends ModulSistemAggregateArgs> = {
        [P in keyof T & keyof AggregateModulSistem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateModulSistem[P]>
      : GetScalarType<T[P], AggregateModulSistem[P]>
  }




  export type ModulSistemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ModulSistemWhereInput
    orderBy?: ModulSistemOrderByWithAggregationInput | ModulSistemOrderByWithAggregationInput[]
    by: ModulSistemScalarFieldEnum[] | ModulSistemScalarFieldEnum
    having?: ModulSistemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ModulSistemCountAggregateInputType | true
    _avg?: ModulSistemAvgAggregateInputType
    _sum?: ModulSistemSumAggregateInputType
    _min?: ModulSistemMinAggregateInputType
    _max?: ModulSistemMaxAggregateInputType
  }

  export type ModulSistemGroupByOutputType = {
    id: string
    kode: string
    nama: string
    parentId: string | null
    urutan: number
    route: string | null
    iconKey: string | null
    deskripsi: string | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ModulSistemCountAggregateOutputType | null
    _avg: ModulSistemAvgAggregateOutputType | null
    _sum: ModulSistemSumAggregateOutputType | null
    _min: ModulSistemMinAggregateOutputType | null
    _max: ModulSistemMaxAggregateOutputType | null
  }

  type GetModulSistemGroupByPayload<T extends ModulSistemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ModulSistemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ModulSistemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ModulSistemGroupByOutputType[P]>
            : GetScalarType<T[P], ModulSistemGroupByOutputType[P]>
        }
      >
    >


  export type ModulSistemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    parentId?: boolean
    urutan?: boolean
    route?: boolean
    iconKey?: boolean
    deskripsi?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    parent?: boolean | ModulSistem$parentArgs<ExtArgs>
    children?: boolean | ModulSistem$childrenArgs<ExtArgs>
    _count?: boolean | ModulSistemCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["modulSistem"]>

  export type ModulSistemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    parentId?: boolean
    urutan?: boolean
    route?: boolean
    iconKey?: boolean
    deskripsi?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    parent?: boolean | ModulSistem$parentArgs<ExtArgs>
  }, ExtArgs["result"]["modulSistem"]>

  export type ModulSistemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kode?: boolean
    nama?: boolean
    parentId?: boolean
    urutan?: boolean
    route?: boolean
    iconKey?: boolean
    deskripsi?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    parent?: boolean | ModulSistem$parentArgs<ExtArgs>
  }, ExtArgs["result"]["modulSistem"]>

  export type ModulSistemSelectScalar = {
    id?: boolean
    kode?: boolean
    nama?: boolean
    parentId?: boolean
    urutan?: boolean
    route?: boolean
    iconKey?: boolean
    deskripsi?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ModulSistemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kode" | "nama" | "parentId" | "urutan" | "route" | "iconKey" | "deskripsi" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["modulSistem"]>
  export type ModulSistemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | ModulSistem$parentArgs<ExtArgs>
    children?: boolean | ModulSistem$childrenArgs<ExtArgs>
    _count?: boolean | ModulSistemCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ModulSistemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | ModulSistem$parentArgs<ExtArgs>
  }
  export type ModulSistemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | ModulSistem$parentArgs<ExtArgs>
  }

  export type $ModulSistemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ModulSistem"
    objects: {
      parent: Prisma.$ModulSistemPayload<ExtArgs> | null
      children: Prisma.$ModulSistemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      kode: string
      nama: string
      parentId: string | null
      urutan: number
      route: string | null
      iconKey: string | null
      deskripsi: string | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["modulSistem"]>
    composites: {}
  }

  type ModulSistemGetPayload<S extends boolean | null | undefined | ModulSistemDefaultArgs> = $Result.GetResult<Prisma.$ModulSistemPayload, S>

  type ModulSistemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ModulSistemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ModulSistemCountAggregateInputType | true
    }

  export interface ModulSistemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ModulSistem'], meta: { name: 'ModulSistem' } }
    /**
     * Find zero or one ModulSistem that matches the filter.
     * @param {ModulSistemFindUniqueArgs} args - Arguments to find a ModulSistem
     * @example
     * // Get one ModulSistem
     * const modulSistem = await prisma.modulSistem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ModulSistemFindUniqueArgs>(args: SelectSubset<T, ModulSistemFindUniqueArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ModulSistem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ModulSistemFindUniqueOrThrowArgs} args - Arguments to find a ModulSistem
     * @example
     * // Get one ModulSistem
     * const modulSistem = await prisma.modulSistem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ModulSistemFindUniqueOrThrowArgs>(args: SelectSubset<T, ModulSistemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ModulSistem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemFindFirstArgs} args - Arguments to find a ModulSistem
     * @example
     * // Get one ModulSistem
     * const modulSistem = await prisma.modulSistem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ModulSistemFindFirstArgs>(args?: SelectSubset<T, ModulSistemFindFirstArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ModulSistem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemFindFirstOrThrowArgs} args - Arguments to find a ModulSistem
     * @example
     * // Get one ModulSistem
     * const modulSistem = await prisma.modulSistem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ModulSistemFindFirstOrThrowArgs>(args?: SelectSubset<T, ModulSistemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ModulSistems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ModulSistems
     * const modulSistems = await prisma.modulSistem.findMany()
     * 
     * // Get first 10 ModulSistems
     * const modulSistems = await prisma.modulSistem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const modulSistemWithIdOnly = await prisma.modulSistem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ModulSistemFindManyArgs>(args?: SelectSubset<T, ModulSistemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ModulSistem.
     * @param {ModulSistemCreateArgs} args - Arguments to create a ModulSistem.
     * @example
     * // Create one ModulSistem
     * const ModulSistem = await prisma.modulSistem.create({
     *   data: {
     *     // ... data to create a ModulSistem
     *   }
     * })
     * 
     */
    create<T extends ModulSistemCreateArgs>(args: SelectSubset<T, ModulSistemCreateArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ModulSistems.
     * @param {ModulSistemCreateManyArgs} args - Arguments to create many ModulSistems.
     * @example
     * // Create many ModulSistems
     * const modulSistem = await prisma.modulSistem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ModulSistemCreateManyArgs>(args?: SelectSubset<T, ModulSistemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ModulSistems and returns the data saved in the database.
     * @param {ModulSistemCreateManyAndReturnArgs} args - Arguments to create many ModulSistems.
     * @example
     * // Create many ModulSistems
     * const modulSistem = await prisma.modulSistem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ModulSistems and only return the `id`
     * const modulSistemWithIdOnly = await prisma.modulSistem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ModulSistemCreateManyAndReturnArgs>(args?: SelectSubset<T, ModulSistemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ModulSistem.
     * @param {ModulSistemDeleteArgs} args - Arguments to delete one ModulSistem.
     * @example
     * // Delete one ModulSistem
     * const ModulSistem = await prisma.modulSistem.delete({
     *   where: {
     *     // ... filter to delete one ModulSistem
     *   }
     * })
     * 
     */
    delete<T extends ModulSistemDeleteArgs>(args: SelectSubset<T, ModulSistemDeleteArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ModulSistem.
     * @param {ModulSistemUpdateArgs} args - Arguments to update one ModulSistem.
     * @example
     * // Update one ModulSistem
     * const modulSistem = await prisma.modulSistem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ModulSistemUpdateArgs>(args: SelectSubset<T, ModulSistemUpdateArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ModulSistems.
     * @param {ModulSistemDeleteManyArgs} args - Arguments to filter ModulSistems to delete.
     * @example
     * // Delete a few ModulSistems
     * const { count } = await prisma.modulSistem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ModulSistemDeleteManyArgs>(args?: SelectSubset<T, ModulSistemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ModulSistems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ModulSistems
     * const modulSistem = await prisma.modulSistem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ModulSistemUpdateManyArgs>(args: SelectSubset<T, ModulSistemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ModulSistems and returns the data updated in the database.
     * @param {ModulSistemUpdateManyAndReturnArgs} args - Arguments to update many ModulSistems.
     * @example
     * // Update many ModulSistems
     * const modulSistem = await prisma.modulSistem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ModulSistems and only return the `id`
     * const modulSistemWithIdOnly = await prisma.modulSistem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ModulSistemUpdateManyAndReturnArgs>(args: SelectSubset<T, ModulSistemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ModulSistem.
     * @param {ModulSistemUpsertArgs} args - Arguments to update or create a ModulSistem.
     * @example
     * // Update or create a ModulSistem
     * const modulSistem = await prisma.modulSistem.upsert({
     *   create: {
     *     // ... data to create a ModulSistem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ModulSistem we want to update
     *   }
     * })
     */
    upsert<T extends ModulSistemUpsertArgs>(args: SelectSubset<T, ModulSistemUpsertArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ModulSistems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemCountArgs} args - Arguments to filter ModulSistems to count.
     * @example
     * // Count the number of ModulSistems
     * const count = await prisma.modulSistem.count({
     *   where: {
     *     // ... the filter for the ModulSistems we want to count
     *   }
     * })
    **/
    count<T extends ModulSistemCountArgs>(
      args?: Subset<T, ModulSistemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ModulSistemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ModulSistem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ModulSistemAggregateArgs>(args: Subset<T, ModulSistemAggregateArgs>): Prisma.PrismaPromise<GetModulSistemAggregateType<T>>

    /**
     * Group by ModulSistem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ModulSistemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ModulSistemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ModulSistemGroupByArgs['orderBy'] }
        : { orderBy?: ModulSistemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ModulSistemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetModulSistemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ModulSistem model
   */
  readonly fields: ModulSistemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ModulSistem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ModulSistemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parent<T extends ModulSistem$parentArgs<ExtArgs> = {}>(args?: Subset<T, ModulSistem$parentArgs<ExtArgs>>): Prisma__ModulSistemClient<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    children<T extends ModulSistem$childrenArgs<ExtArgs> = {}>(args?: Subset<T, ModulSistem$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ModulSistemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ModulSistem model
   */
  interface ModulSistemFieldRefs {
    readonly id: FieldRef<"ModulSistem", 'String'>
    readonly kode: FieldRef<"ModulSistem", 'String'>
    readonly nama: FieldRef<"ModulSistem", 'String'>
    readonly parentId: FieldRef<"ModulSistem", 'String'>
    readonly urutan: FieldRef<"ModulSistem", 'Int'>
    readonly route: FieldRef<"ModulSistem", 'String'>
    readonly iconKey: FieldRef<"ModulSistem", 'String'>
    readonly deskripsi: FieldRef<"ModulSistem", 'String'>
    readonly isActive: FieldRef<"ModulSistem", 'Boolean'>
    readonly createdAt: FieldRef<"ModulSistem", 'DateTime'>
    readonly updatedAt: FieldRef<"ModulSistem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ModulSistem findUnique
   */
  export type ModulSistemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * Filter, which ModulSistem to fetch.
     */
    where: ModulSistemWhereUniqueInput
  }

  /**
   * ModulSistem findUniqueOrThrow
   */
  export type ModulSistemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * Filter, which ModulSistem to fetch.
     */
    where: ModulSistemWhereUniqueInput
  }

  /**
   * ModulSistem findFirst
   */
  export type ModulSistemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * Filter, which ModulSistem to fetch.
     */
    where?: ModulSistemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModulSistems to fetch.
     */
    orderBy?: ModulSistemOrderByWithRelationInput | ModulSistemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ModulSistems.
     */
    cursor?: ModulSistemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModulSistems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModulSistems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ModulSistems.
     */
    distinct?: ModulSistemScalarFieldEnum | ModulSistemScalarFieldEnum[]
  }

  /**
   * ModulSistem findFirstOrThrow
   */
  export type ModulSistemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * Filter, which ModulSistem to fetch.
     */
    where?: ModulSistemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModulSistems to fetch.
     */
    orderBy?: ModulSistemOrderByWithRelationInput | ModulSistemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ModulSistems.
     */
    cursor?: ModulSistemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModulSistems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModulSistems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ModulSistems.
     */
    distinct?: ModulSistemScalarFieldEnum | ModulSistemScalarFieldEnum[]
  }

  /**
   * ModulSistem findMany
   */
  export type ModulSistemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * Filter, which ModulSistems to fetch.
     */
    where?: ModulSistemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ModulSistems to fetch.
     */
    orderBy?: ModulSistemOrderByWithRelationInput | ModulSistemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ModulSistems.
     */
    cursor?: ModulSistemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ModulSistems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ModulSistems.
     */
    skip?: number
    distinct?: ModulSistemScalarFieldEnum | ModulSistemScalarFieldEnum[]
  }

  /**
   * ModulSistem create
   */
  export type ModulSistemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * The data needed to create a ModulSistem.
     */
    data: XOR<ModulSistemCreateInput, ModulSistemUncheckedCreateInput>
  }

  /**
   * ModulSistem createMany
   */
  export type ModulSistemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ModulSistems.
     */
    data: ModulSistemCreateManyInput | ModulSistemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ModulSistem createManyAndReturn
   */
  export type ModulSistemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * The data used to create many ModulSistems.
     */
    data: ModulSistemCreateManyInput | ModulSistemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ModulSistem update
   */
  export type ModulSistemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * The data needed to update a ModulSistem.
     */
    data: XOR<ModulSistemUpdateInput, ModulSistemUncheckedUpdateInput>
    /**
     * Choose, which ModulSistem to update.
     */
    where: ModulSistemWhereUniqueInput
  }

  /**
   * ModulSistem updateMany
   */
  export type ModulSistemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ModulSistems.
     */
    data: XOR<ModulSistemUpdateManyMutationInput, ModulSistemUncheckedUpdateManyInput>
    /**
     * Filter which ModulSistems to update
     */
    where?: ModulSistemWhereInput
    /**
     * Limit how many ModulSistems to update.
     */
    limit?: number
  }

  /**
   * ModulSistem updateManyAndReturn
   */
  export type ModulSistemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * The data used to update ModulSistems.
     */
    data: XOR<ModulSistemUpdateManyMutationInput, ModulSistemUncheckedUpdateManyInput>
    /**
     * Filter which ModulSistems to update
     */
    where?: ModulSistemWhereInput
    /**
     * Limit how many ModulSistems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ModulSistem upsert
   */
  export type ModulSistemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * The filter to search for the ModulSistem to update in case it exists.
     */
    where: ModulSistemWhereUniqueInput
    /**
     * In case the ModulSistem found by the `where` argument doesn't exist, create a new ModulSistem with this data.
     */
    create: XOR<ModulSistemCreateInput, ModulSistemUncheckedCreateInput>
    /**
     * In case the ModulSistem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ModulSistemUpdateInput, ModulSistemUncheckedUpdateInput>
  }

  /**
   * ModulSistem delete
   */
  export type ModulSistemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    /**
     * Filter which ModulSistem to delete.
     */
    where: ModulSistemWhereUniqueInput
  }

  /**
   * ModulSistem deleteMany
   */
  export type ModulSistemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ModulSistems to delete
     */
    where?: ModulSistemWhereInput
    /**
     * Limit how many ModulSistems to delete.
     */
    limit?: number
  }

  /**
   * ModulSistem.parent
   */
  export type ModulSistem$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    where?: ModulSistemWhereInput
  }

  /**
   * ModulSistem.children
   */
  export type ModulSistem$childrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
    where?: ModulSistemWhereInput
    orderBy?: ModulSistemOrderByWithRelationInput | ModulSistemOrderByWithRelationInput[]
    cursor?: ModulSistemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ModulSistemScalarFieldEnum | ModulSistemScalarFieldEnum[]
  }

  /**
   * ModulSistem without action
   */
  export type ModulSistemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ModulSistem
     */
    select?: ModulSistemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ModulSistem
     */
    omit?: ModulSistemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ModulSistemInclude<ExtArgs> | null
  }


  /**
   * Model PanitiaSafariDaerah
   */

  export type AggregatePanitiaSafariDaerah = {
    _count: PanitiaSafariDaerahCountAggregateOutputType | null
    _min: PanitiaSafariDaerahMinAggregateOutputType | null
    _max: PanitiaSafariDaerahMaxAggregateOutputType | null
  }

  export type PanitiaSafariDaerahMinAggregateOutputType = {
    id: string | null
    nama: string | null
    kodeIndeks: string | null
    tingkat: $Enums.TingkatKepengurusan | null
    parentId: string | null
    akunId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PanitiaSafariDaerahMaxAggregateOutputType = {
    id: string | null
    nama: string | null
    kodeIndeks: string | null
    tingkat: $Enums.TingkatKepengurusan | null
    parentId: string | null
    akunId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PanitiaSafariDaerahCountAggregateOutputType = {
    id: number
    nama: number
    kodeIndeks: number
    tingkat: number
    parentId: number
    akunId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PanitiaSafariDaerahMinAggregateInputType = {
    id?: true
    nama?: true
    kodeIndeks?: true
    tingkat?: true
    parentId?: true
    akunId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PanitiaSafariDaerahMaxAggregateInputType = {
    id?: true
    nama?: true
    kodeIndeks?: true
    tingkat?: true
    parentId?: true
    akunId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PanitiaSafariDaerahCountAggregateInputType = {
    id?: true
    nama?: true
    kodeIndeks?: true
    tingkat?: true
    parentId?: true
    akunId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PanitiaSafariDaerahAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PanitiaSafariDaerah to aggregate.
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PanitiaSafariDaerahs to fetch.
     */
    orderBy?: PanitiaSafariDaerahOrderByWithRelationInput | PanitiaSafariDaerahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PanitiaSafariDaerahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PanitiaSafariDaerahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PanitiaSafariDaerahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PanitiaSafariDaerahs
    **/
    _count?: true | PanitiaSafariDaerahCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PanitiaSafariDaerahMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PanitiaSafariDaerahMaxAggregateInputType
  }

  export type GetPanitiaSafariDaerahAggregateType<T extends PanitiaSafariDaerahAggregateArgs> = {
        [P in keyof T & keyof AggregatePanitiaSafariDaerah]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePanitiaSafariDaerah[P]>
      : GetScalarType<T[P], AggregatePanitiaSafariDaerah[P]>
  }




  export type PanitiaSafariDaerahGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PanitiaSafariDaerahWhereInput
    orderBy?: PanitiaSafariDaerahOrderByWithAggregationInput | PanitiaSafariDaerahOrderByWithAggregationInput[]
    by: PanitiaSafariDaerahScalarFieldEnum[] | PanitiaSafariDaerahScalarFieldEnum
    having?: PanitiaSafariDaerahScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PanitiaSafariDaerahCountAggregateInputType | true
    _min?: PanitiaSafariDaerahMinAggregateInputType
    _max?: PanitiaSafariDaerahMaxAggregateInputType
  }

  export type PanitiaSafariDaerahGroupByOutputType = {
    id: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId: string | null
    akunId: string | null
    createdAt: Date
    updatedAt: Date
    _count: PanitiaSafariDaerahCountAggregateOutputType | null
    _min: PanitiaSafariDaerahMinAggregateOutputType | null
    _max: PanitiaSafariDaerahMaxAggregateOutputType | null
  }

  type GetPanitiaSafariDaerahGroupByPayload<T extends PanitiaSafariDaerahGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PanitiaSafariDaerahGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PanitiaSafariDaerahGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PanitiaSafariDaerahGroupByOutputType[P]>
            : GetScalarType<T[P], PanitiaSafariDaerahGroupByOutputType[P]>
        }
      >
    >


  export type PanitiaSafariDaerahSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    kodeIndeks?: boolean
    tingkat?: boolean
    parentId?: boolean
    akunId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    parent?: boolean | PanitiaSafariDaerah$parentArgs<ExtArgs>
    children?: boolean | PanitiaSafariDaerah$childrenArgs<ExtArgs>
    delegasi?: boolean | PanitiaSafariDaerah$delegasiArgs<ExtArgs>
    laporanI?: boolean | PanitiaSafariDaerah$laporanIArgs<ExtArgs>
    laporanII?: boolean | PanitiaSafariDaerah$laporanIIArgs<ExtArgs>
    laporanIII?: boolean | PanitiaSafariDaerah$laporanIIIArgs<ExtArgs>
    laporanIV?: boolean | PanitiaSafariDaerah$laporanIVArgs<ExtArgs>
    laporanV?: boolean | PanitiaSafariDaerah$laporanVArgs<ExtArgs>
    akun?: boolean | PanitiaSafariDaerah$akunArgs<ExtArgs>
    basecamp?: boolean | PanitiaSafariDaerah$basecampArgs<ExtArgs>
    _count?: boolean | PanitiaSafariDaerahCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["panitiaSafariDaerah"]>

  export type PanitiaSafariDaerahSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    kodeIndeks?: boolean
    tingkat?: boolean
    parentId?: boolean
    akunId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    parent?: boolean | PanitiaSafariDaerah$parentArgs<ExtArgs>
  }, ExtArgs["result"]["panitiaSafariDaerah"]>

  export type PanitiaSafariDaerahSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    kodeIndeks?: boolean
    tingkat?: boolean
    parentId?: boolean
    akunId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    parent?: boolean | PanitiaSafariDaerah$parentArgs<ExtArgs>
  }, ExtArgs["result"]["panitiaSafariDaerah"]>

  export type PanitiaSafariDaerahSelectScalar = {
    id?: boolean
    nama?: boolean
    kodeIndeks?: boolean
    tingkat?: boolean
    parentId?: boolean
    akunId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PanitiaSafariDaerahOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "kodeIndeks" | "tingkat" | "parentId" | "akunId" | "createdAt" | "updatedAt", ExtArgs["result"]["panitiaSafariDaerah"]>
  export type PanitiaSafariDaerahInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | PanitiaSafariDaerah$parentArgs<ExtArgs>
    children?: boolean | PanitiaSafariDaerah$childrenArgs<ExtArgs>
    delegasi?: boolean | PanitiaSafariDaerah$delegasiArgs<ExtArgs>
    laporanI?: boolean | PanitiaSafariDaerah$laporanIArgs<ExtArgs>
    laporanII?: boolean | PanitiaSafariDaerah$laporanIIArgs<ExtArgs>
    laporanIII?: boolean | PanitiaSafariDaerah$laporanIIIArgs<ExtArgs>
    laporanIV?: boolean | PanitiaSafariDaerah$laporanIVArgs<ExtArgs>
    laporanV?: boolean | PanitiaSafariDaerah$laporanVArgs<ExtArgs>
    akun?: boolean | PanitiaSafariDaerah$akunArgs<ExtArgs>
    basecamp?: boolean | PanitiaSafariDaerah$basecampArgs<ExtArgs>
    _count?: boolean | PanitiaSafariDaerahCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PanitiaSafariDaerahIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | PanitiaSafariDaerah$parentArgs<ExtArgs>
  }
  export type PanitiaSafariDaerahIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    parent?: boolean | PanitiaSafariDaerah$parentArgs<ExtArgs>
  }

  export type $PanitiaSafariDaerahPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PanitiaSafariDaerah"
    objects: {
      parent: Prisma.$PanitiaSafariDaerahPayload<ExtArgs> | null
      children: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>[]
      delegasi: Prisma.$DelegasiSafariRamadanPayload<ExtArgs>[]
      laporanI: Prisma.$LaporanSafariIPayload<ExtArgs>[]
      laporanII: Prisma.$LaporanSafariIIPayload<ExtArgs>[]
      laporanIII: Prisma.$LaporanSafariIIIPayload<ExtArgs>[]
      laporanIV: Prisma.$LaporanSafariIVPayload<ExtArgs>[]
      laporanV: Prisma.$LaporanSafariVPayload<ExtArgs>[]
      akun: Prisma.$AkunPayload<ExtArgs>[]
      basecamp: Prisma.$BasecampPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nama: string
      kodeIndeks: string
      tingkat: $Enums.TingkatKepengurusan
      parentId: string | null
      akunId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["panitiaSafariDaerah"]>
    composites: {}
  }

  type PanitiaSafariDaerahGetPayload<S extends boolean | null | undefined | PanitiaSafariDaerahDefaultArgs> = $Result.GetResult<Prisma.$PanitiaSafariDaerahPayload, S>

  type PanitiaSafariDaerahCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PanitiaSafariDaerahFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PanitiaSafariDaerahCountAggregateInputType | true
    }

  export interface PanitiaSafariDaerahDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PanitiaSafariDaerah'], meta: { name: 'PanitiaSafariDaerah' } }
    /**
     * Find zero or one PanitiaSafariDaerah that matches the filter.
     * @param {PanitiaSafariDaerahFindUniqueArgs} args - Arguments to find a PanitiaSafariDaerah
     * @example
     * // Get one PanitiaSafariDaerah
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PanitiaSafariDaerahFindUniqueArgs>(args: SelectSubset<T, PanitiaSafariDaerahFindUniqueArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PanitiaSafariDaerah that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PanitiaSafariDaerahFindUniqueOrThrowArgs} args - Arguments to find a PanitiaSafariDaerah
     * @example
     * // Get one PanitiaSafariDaerah
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PanitiaSafariDaerahFindUniqueOrThrowArgs>(args: SelectSubset<T, PanitiaSafariDaerahFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PanitiaSafariDaerah that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahFindFirstArgs} args - Arguments to find a PanitiaSafariDaerah
     * @example
     * // Get one PanitiaSafariDaerah
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PanitiaSafariDaerahFindFirstArgs>(args?: SelectSubset<T, PanitiaSafariDaerahFindFirstArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PanitiaSafariDaerah that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahFindFirstOrThrowArgs} args - Arguments to find a PanitiaSafariDaerah
     * @example
     * // Get one PanitiaSafariDaerah
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PanitiaSafariDaerahFindFirstOrThrowArgs>(args?: SelectSubset<T, PanitiaSafariDaerahFindFirstOrThrowArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PanitiaSafariDaerahs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PanitiaSafariDaerahs
     * const panitiaSafariDaerahs = await prisma.panitiaSafariDaerah.findMany()
     * 
     * // Get first 10 PanitiaSafariDaerahs
     * const panitiaSafariDaerahs = await prisma.panitiaSafariDaerah.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const panitiaSafariDaerahWithIdOnly = await prisma.panitiaSafariDaerah.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PanitiaSafariDaerahFindManyArgs>(args?: SelectSubset<T, PanitiaSafariDaerahFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PanitiaSafariDaerah.
     * @param {PanitiaSafariDaerahCreateArgs} args - Arguments to create a PanitiaSafariDaerah.
     * @example
     * // Create one PanitiaSafariDaerah
     * const PanitiaSafariDaerah = await prisma.panitiaSafariDaerah.create({
     *   data: {
     *     // ... data to create a PanitiaSafariDaerah
     *   }
     * })
     * 
     */
    create<T extends PanitiaSafariDaerahCreateArgs>(args: SelectSubset<T, PanitiaSafariDaerahCreateArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PanitiaSafariDaerahs.
     * @param {PanitiaSafariDaerahCreateManyArgs} args - Arguments to create many PanitiaSafariDaerahs.
     * @example
     * // Create many PanitiaSafariDaerahs
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PanitiaSafariDaerahCreateManyArgs>(args?: SelectSubset<T, PanitiaSafariDaerahCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PanitiaSafariDaerahs and returns the data saved in the database.
     * @param {PanitiaSafariDaerahCreateManyAndReturnArgs} args - Arguments to create many PanitiaSafariDaerahs.
     * @example
     * // Create many PanitiaSafariDaerahs
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PanitiaSafariDaerahs and only return the `id`
     * const panitiaSafariDaerahWithIdOnly = await prisma.panitiaSafariDaerah.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PanitiaSafariDaerahCreateManyAndReturnArgs>(args?: SelectSubset<T, PanitiaSafariDaerahCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PanitiaSafariDaerah.
     * @param {PanitiaSafariDaerahDeleteArgs} args - Arguments to delete one PanitiaSafariDaerah.
     * @example
     * // Delete one PanitiaSafariDaerah
     * const PanitiaSafariDaerah = await prisma.panitiaSafariDaerah.delete({
     *   where: {
     *     // ... filter to delete one PanitiaSafariDaerah
     *   }
     * })
     * 
     */
    delete<T extends PanitiaSafariDaerahDeleteArgs>(args: SelectSubset<T, PanitiaSafariDaerahDeleteArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PanitiaSafariDaerah.
     * @param {PanitiaSafariDaerahUpdateArgs} args - Arguments to update one PanitiaSafariDaerah.
     * @example
     * // Update one PanitiaSafariDaerah
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PanitiaSafariDaerahUpdateArgs>(args: SelectSubset<T, PanitiaSafariDaerahUpdateArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PanitiaSafariDaerahs.
     * @param {PanitiaSafariDaerahDeleteManyArgs} args - Arguments to filter PanitiaSafariDaerahs to delete.
     * @example
     * // Delete a few PanitiaSafariDaerahs
     * const { count } = await prisma.panitiaSafariDaerah.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PanitiaSafariDaerahDeleteManyArgs>(args?: SelectSubset<T, PanitiaSafariDaerahDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PanitiaSafariDaerahs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PanitiaSafariDaerahs
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PanitiaSafariDaerahUpdateManyArgs>(args: SelectSubset<T, PanitiaSafariDaerahUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PanitiaSafariDaerahs and returns the data updated in the database.
     * @param {PanitiaSafariDaerahUpdateManyAndReturnArgs} args - Arguments to update many PanitiaSafariDaerahs.
     * @example
     * // Update many PanitiaSafariDaerahs
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PanitiaSafariDaerahs and only return the `id`
     * const panitiaSafariDaerahWithIdOnly = await prisma.panitiaSafariDaerah.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PanitiaSafariDaerahUpdateManyAndReturnArgs>(args: SelectSubset<T, PanitiaSafariDaerahUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PanitiaSafariDaerah.
     * @param {PanitiaSafariDaerahUpsertArgs} args - Arguments to update or create a PanitiaSafariDaerah.
     * @example
     * // Update or create a PanitiaSafariDaerah
     * const panitiaSafariDaerah = await prisma.panitiaSafariDaerah.upsert({
     *   create: {
     *     // ... data to create a PanitiaSafariDaerah
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PanitiaSafariDaerah we want to update
     *   }
     * })
     */
    upsert<T extends PanitiaSafariDaerahUpsertArgs>(args: SelectSubset<T, PanitiaSafariDaerahUpsertArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PanitiaSafariDaerahs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahCountArgs} args - Arguments to filter PanitiaSafariDaerahs to count.
     * @example
     * // Count the number of PanitiaSafariDaerahs
     * const count = await prisma.panitiaSafariDaerah.count({
     *   where: {
     *     // ... the filter for the PanitiaSafariDaerahs we want to count
     *   }
     * })
    **/
    count<T extends PanitiaSafariDaerahCountArgs>(
      args?: Subset<T, PanitiaSafariDaerahCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PanitiaSafariDaerahCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PanitiaSafariDaerah.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PanitiaSafariDaerahAggregateArgs>(args: Subset<T, PanitiaSafariDaerahAggregateArgs>): Prisma.PrismaPromise<GetPanitiaSafariDaerahAggregateType<T>>

    /**
     * Group by PanitiaSafariDaerah.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PanitiaSafariDaerahGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PanitiaSafariDaerahGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PanitiaSafariDaerahGroupByArgs['orderBy'] }
        : { orderBy?: PanitiaSafariDaerahGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PanitiaSafariDaerahGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPanitiaSafariDaerahGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PanitiaSafariDaerah model
   */
  readonly fields: PanitiaSafariDaerahFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PanitiaSafariDaerah.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PanitiaSafariDaerahClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    parent<T extends PanitiaSafariDaerah$parentArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$parentArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    children<T extends PanitiaSafariDaerah$childrenArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    delegasi<T extends PanitiaSafariDaerah$delegasiArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$delegasiArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    laporanI<T extends PanitiaSafariDaerah$laporanIArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$laporanIArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    laporanII<T extends PanitiaSafariDaerah$laporanIIArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$laporanIIArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    laporanIII<T extends PanitiaSafariDaerah$laporanIIIArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$laporanIIIArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    laporanIV<T extends PanitiaSafariDaerah$laporanIVArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$laporanIVArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    laporanV<T extends PanitiaSafariDaerah$laporanVArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$laporanVArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    akun<T extends PanitiaSafariDaerah$akunArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$akunArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    basecamp<T extends PanitiaSafariDaerah$basecampArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerah$basecampArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PanitiaSafariDaerah model
   */
  interface PanitiaSafariDaerahFieldRefs {
    readonly id: FieldRef<"PanitiaSafariDaerah", 'String'>
    readonly nama: FieldRef<"PanitiaSafariDaerah", 'String'>
    readonly kodeIndeks: FieldRef<"PanitiaSafariDaerah", 'String'>
    readonly tingkat: FieldRef<"PanitiaSafariDaerah", 'TingkatKepengurusan'>
    readonly parentId: FieldRef<"PanitiaSafariDaerah", 'String'>
    readonly akunId: FieldRef<"PanitiaSafariDaerah", 'String'>
    readonly createdAt: FieldRef<"PanitiaSafariDaerah", 'DateTime'>
    readonly updatedAt: FieldRef<"PanitiaSafariDaerah", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PanitiaSafariDaerah findUnique
   */
  export type PanitiaSafariDaerahFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * Filter, which PanitiaSafariDaerah to fetch.
     */
    where: PanitiaSafariDaerahWhereUniqueInput
  }

  /**
   * PanitiaSafariDaerah findUniqueOrThrow
   */
  export type PanitiaSafariDaerahFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * Filter, which PanitiaSafariDaerah to fetch.
     */
    where: PanitiaSafariDaerahWhereUniqueInput
  }

  /**
   * PanitiaSafariDaerah findFirst
   */
  export type PanitiaSafariDaerahFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * Filter, which PanitiaSafariDaerah to fetch.
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PanitiaSafariDaerahs to fetch.
     */
    orderBy?: PanitiaSafariDaerahOrderByWithRelationInput | PanitiaSafariDaerahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PanitiaSafariDaerahs.
     */
    cursor?: PanitiaSafariDaerahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PanitiaSafariDaerahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PanitiaSafariDaerahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PanitiaSafariDaerahs.
     */
    distinct?: PanitiaSafariDaerahScalarFieldEnum | PanitiaSafariDaerahScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah findFirstOrThrow
   */
  export type PanitiaSafariDaerahFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * Filter, which PanitiaSafariDaerah to fetch.
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PanitiaSafariDaerahs to fetch.
     */
    orderBy?: PanitiaSafariDaerahOrderByWithRelationInput | PanitiaSafariDaerahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PanitiaSafariDaerahs.
     */
    cursor?: PanitiaSafariDaerahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PanitiaSafariDaerahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PanitiaSafariDaerahs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PanitiaSafariDaerahs.
     */
    distinct?: PanitiaSafariDaerahScalarFieldEnum | PanitiaSafariDaerahScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah findMany
   */
  export type PanitiaSafariDaerahFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * Filter, which PanitiaSafariDaerahs to fetch.
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PanitiaSafariDaerahs to fetch.
     */
    orderBy?: PanitiaSafariDaerahOrderByWithRelationInput | PanitiaSafariDaerahOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PanitiaSafariDaerahs.
     */
    cursor?: PanitiaSafariDaerahWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PanitiaSafariDaerahs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PanitiaSafariDaerahs.
     */
    skip?: number
    distinct?: PanitiaSafariDaerahScalarFieldEnum | PanitiaSafariDaerahScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah create
   */
  export type PanitiaSafariDaerahCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * The data needed to create a PanitiaSafariDaerah.
     */
    data: XOR<PanitiaSafariDaerahCreateInput, PanitiaSafariDaerahUncheckedCreateInput>
  }

  /**
   * PanitiaSafariDaerah createMany
   */
  export type PanitiaSafariDaerahCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PanitiaSafariDaerahs.
     */
    data: PanitiaSafariDaerahCreateManyInput | PanitiaSafariDaerahCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PanitiaSafariDaerah createManyAndReturn
   */
  export type PanitiaSafariDaerahCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * The data used to create many PanitiaSafariDaerahs.
     */
    data: PanitiaSafariDaerahCreateManyInput | PanitiaSafariDaerahCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PanitiaSafariDaerah update
   */
  export type PanitiaSafariDaerahUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * The data needed to update a PanitiaSafariDaerah.
     */
    data: XOR<PanitiaSafariDaerahUpdateInput, PanitiaSafariDaerahUncheckedUpdateInput>
    /**
     * Choose, which PanitiaSafariDaerah to update.
     */
    where: PanitiaSafariDaerahWhereUniqueInput
  }

  /**
   * PanitiaSafariDaerah updateMany
   */
  export type PanitiaSafariDaerahUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PanitiaSafariDaerahs.
     */
    data: XOR<PanitiaSafariDaerahUpdateManyMutationInput, PanitiaSafariDaerahUncheckedUpdateManyInput>
    /**
     * Filter which PanitiaSafariDaerahs to update
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * Limit how many PanitiaSafariDaerahs to update.
     */
    limit?: number
  }

  /**
   * PanitiaSafariDaerah updateManyAndReturn
   */
  export type PanitiaSafariDaerahUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * The data used to update PanitiaSafariDaerahs.
     */
    data: XOR<PanitiaSafariDaerahUpdateManyMutationInput, PanitiaSafariDaerahUncheckedUpdateManyInput>
    /**
     * Filter which PanitiaSafariDaerahs to update
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * Limit how many PanitiaSafariDaerahs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PanitiaSafariDaerah upsert
   */
  export type PanitiaSafariDaerahUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * The filter to search for the PanitiaSafariDaerah to update in case it exists.
     */
    where: PanitiaSafariDaerahWhereUniqueInput
    /**
     * In case the PanitiaSafariDaerah found by the `where` argument doesn't exist, create a new PanitiaSafariDaerah with this data.
     */
    create: XOR<PanitiaSafariDaerahCreateInput, PanitiaSafariDaerahUncheckedCreateInput>
    /**
     * In case the PanitiaSafariDaerah was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PanitiaSafariDaerahUpdateInput, PanitiaSafariDaerahUncheckedUpdateInput>
  }

  /**
   * PanitiaSafariDaerah delete
   */
  export type PanitiaSafariDaerahDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    /**
     * Filter which PanitiaSafariDaerah to delete.
     */
    where: PanitiaSafariDaerahWhereUniqueInput
  }

  /**
   * PanitiaSafariDaerah deleteMany
   */
  export type PanitiaSafariDaerahDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PanitiaSafariDaerahs to delete
     */
    where?: PanitiaSafariDaerahWhereInput
    /**
     * Limit how many PanitiaSafariDaerahs to delete.
     */
    limit?: number
  }

  /**
   * PanitiaSafariDaerah.parent
   */
  export type PanitiaSafariDaerah$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    where?: PanitiaSafariDaerahWhereInput
  }

  /**
   * PanitiaSafariDaerah.children
   */
  export type PanitiaSafariDaerah$childrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    where?: PanitiaSafariDaerahWhereInput
    orderBy?: PanitiaSafariDaerahOrderByWithRelationInput | PanitiaSafariDaerahOrderByWithRelationInput[]
    cursor?: PanitiaSafariDaerahWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PanitiaSafariDaerahScalarFieldEnum | PanitiaSafariDaerahScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.delegasi
   */
  export type PanitiaSafariDaerah$delegasiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    where?: DelegasiSafariRamadanWhereInput
    orderBy?: DelegasiSafariRamadanOrderByWithRelationInput | DelegasiSafariRamadanOrderByWithRelationInput[]
    cursor?: DelegasiSafariRamadanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DelegasiSafariRamadanScalarFieldEnum | DelegasiSafariRamadanScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.laporanI
   */
  export type PanitiaSafariDaerah$laporanIArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    where?: LaporanSafariIWhereInput
    orderBy?: LaporanSafariIOrderByWithRelationInput | LaporanSafariIOrderByWithRelationInput[]
    cursor?: LaporanSafariIWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LaporanSafariIScalarFieldEnum | LaporanSafariIScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.laporanII
   */
  export type PanitiaSafariDaerah$laporanIIArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    where?: LaporanSafariIIWhereInput
    orderBy?: LaporanSafariIIOrderByWithRelationInput | LaporanSafariIIOrderByWithRelationInput[]
    cursor?: LaporanSafariIIWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LaporanSafariIIScalarFieldEnum | LaporanSafariIIScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.laporanIII
   */
  export type PanitiaSafariDaerah$laporanIIIArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    where?: LaporanSafariIIIWhereInput
    orderBy?: LaporanSafariIIIOrderByWithRelationInput | LaporanSafariIIIOrderByWithRelationInput[]
    cursor?: LaporanSafariIIIWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LaporanSafariIIIScalarFieldEnum | LaporanSafariIIIScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.laporanIV
   */
  export type PanitiaSafariDaerah$laporanIVArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    where?: LaporanSafariIVWhereInput
    orderBy?: LaporanSafariIVOrderByWithRelationInput | LaporanSafariIVOrderByWithRelationInput[]
    cursor?: LaporanSafariIVWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LaporanSafariIVScalarFieldEnum | LaporanSafariIVScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.laporanV
   */
  export type PanitiaSafariDaerah$laporanVArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    where?: LaporanSafariVWhereInput
    orderBy?: LaporanSafariVOrderByWithRelationInput | LaporanSafariVOrderByWithRelationInput[]
    cursor?: LaporanSafariVWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LaporanSafariVScalarFieldEnum | LaporanSafariVScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.akun
   */
  export type PanitiaSafariDaerah$akunArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    where?: AkunWhereInput
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    cursor?: AkunWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah.basecamp
   */
  export type PanitiaSafariDaerah$basecampArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    where?: BasecampWhereInput
    orderBy?: BasecampOrderByWithRelationInput | BasecampOrderByWithRelationInput[]
    cursor?: BasecampWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BasecampScalarFieldEnum | BasecampScalarFieldEnum[]
  }

  /**
   * PanitiaSafariDaerah without action
   */
  export type PanitiaSafariDaerahDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
  }


  /**
   * Model Basecamp
   */

  export type AggregateBasecamp = {
    _count: BasecampCountAggregateOutputType | null
    _avg: BasecampAvgAggregateOutputType | null
    _sum: BasecampSumAggregateOutputType | null
    _min: BasecampMinAggregateOutputType | null
    _max: BasecampMaxAggregateOutputType | null
  }

  export type BasecampAvgAggregateOutputType = {
    kapasitas: number | null
  }

  export type BasecampSumAggregateOutputType = {
    kapasitas: number | null
  }

  export type BasecampMinAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    nama: string | null
    alamat: string | null
    provinsi: string | null
    kabupaten: string | null
    kecamatan: string | null
    dusun: string | null
    kapasitas: number | null
    penanggungJawab: string | null
    noHp: string | null
    status: $Enums.StatusBasecamp | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BasecampMaxAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    nama: string | null
    alamat: string | null
    provinsi: string | null
    kabupaten: string | null
    kecamatan: string | null
    dusun: string | null
    kapasitas: number | null
    penanggungJawab: string | null
    noHp: string | null
    status: $Enums.StatusBasecamp | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BasecampCountAggregateOutputType = {
    id: number
    panitiaSafariDaerahId: number
    nama: number
    alamat: number
    provinsi: number
    kabupaten: number
    kecamatan: number
    dusun: number
    kapasitas: number
    penanggungJawab: number
    noHp: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BasecampAvgAggregateInputType = {
    kapasitas?: true
  }

  export type BasecampSumAggregateInputType = {
    kapasitas?: true
  }

  export type BasecampMinAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    nama?: true
    alamat?: true
    provinsi?: true
    kabupaten?: true
    kecamatan?: true
    dusun?: true
    kapasitas?: true
    penanggungJawab?: true
    noHp?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BasecampMaxAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    nama?: true
    alamat?: true
    provinsi?: true
    kabupaten?: true
    kecamatan?: true
    dusun?: true
    kapasitas?: true
    penanggungJawab?: true
    noHp?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BasecampCountAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    nama?: true
    alamat?: true
    provinsi?: true
    kabupaten?: true
    kecamatan?: true
    dusun?: true
    kapasitas?: true
    penanggungJawab?: true
    noHp?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BasecampAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Basecamp to aggregate.
     */
    where?: BasecampWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Basecamps to fetch.
     */
    orderBy?: BasecampOrderByWithRelationInput | BasecampOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BasecampWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Basecamps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Basecamps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Basecamps
    **/
    _count?: true | BasecampCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BasecampAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BasecampSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BasecampMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BasecampMaxAggregateInputType
  }

  export type GetBasecampAggregateType<T extends BasecampAggregateArgs> = {
        [P in keyof T & keyof AggregateBasecamp]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBasecamp[P]>
      : GetScalarType<T[P], AggregateBasecamp[P]>
  }




  export type BasecampGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BasecampWhereInput
    orderBy?: BasecampOrderByWithAggregationInput | BasecampOrderByWithAggregationInput[]
    by: BasecampScalarFieldEnum[] | BasecampScalarFieldEnum
    having?: BasecampScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BasecampCountAggregateInputType | true
    _avg?: BasecampAvgAggregateInputType
    _sum?: BasecampSumAggregateInputType
    _min?: BasecampMinAggregateInputType
    _max?: BasecampMaxAggregateInputType
  }

  export type BasecampGroupByOutputType = {
    id: string
    panitiaSafariDaerahId: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun: string | null
    kapasitas: number
    penanggungJawab: string | null
    noHp: string | null
    status: $Enums.StatusBasecamp
    createdAt: Date
    updatedAt: Date
    _count: BasecampCountAggregateOutputType | null
    _avg: BasecampAvgAggregateOutputType | null
    _sum: BasecampSumAggregateOutputType | null
    _min: BasecampMinAggregateOutputType | null
    _max: BasecampMaxAggregateOutputType | null
  }

  type GetBasecampGroupByPayload<T extends BasecampGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BasecampGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BasecampGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BasecampGroupByOutputType[P]>
            : GetScalarType<T[P], BasecampGroupByOutputType[P]>
        }
      >
    >


  export type BasecampSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    nama?: boolean
    alamat?: boolean
    provinsi?: boolean
    kabupaten?: boolean
    kecamatan?: boolean
    dusun?: boolean
    kapasitas?: boolean
    penanggungJawab?: boolean
    noHp?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["basecamp"]>

  export type BasecampSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    nama?: boolean
    alamat?: boolean
    provinsi?: boolean
    kabupaten?: boolean
    kecamatan?: boolean
    dusun?: boolean
    kapasitas?: boolean
    penanggungJawab?: boolean
    noHp?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["basecamp"]>

  export type BasecampSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    nama?: boolean
    alamat?: boolean
    provinsi?: boolean
    kabupaten?: boolean
    kecamatan?: boolean
    dusun?: boolean
    kapasitas?: boolean
    penanggungJawab?: boolean
    noHp?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["basecamp"]>

  export type BasecampSelectScalar = {
    id?: boolean
    panitiaSafariDaerahId?: boolean
    nama?: boolean
    alamat?: boolean
    provinsi?: boolean
    kabupaten?: boolean
    kecamatan?: boolean
    dusun?: boolean
    kapasitas?: boolean
    penanggungJawab?: boolean
    noHp?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BasecampOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "panitiaSafariDaerahId" | "nama" | "alamat" | "provinsi" | "kabupaten" | "kecamatan" | "dusun" | "kapasitas" | "penanggungJawab" | "noHp" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["basecamp"]>
  export type BasecampInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type BasecampIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type BasecampIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $BasecampPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Basecamp"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      panitiaSafariDaerahId: string
      nama: string
      alamat: string
      provinsi: string
      kabupaten: string
      kecamatan: string
      dusun: string | null
      kapasitas: number
      penanggungJawab: string | null
      noHp: string | null
      status: $Enums.StatusBasecamp
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["basecamp"]>
    composites: {}
  }

  type BasecampGetPayload<S extends boolean | null | undefined | BasecampDefaultArgs> = $Result.GetResult<Prisma.$BasecampPayload, S>

  type BasecampCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BasecampFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BasecampCountAggregateInputType | true
    }

  export interface BasecampDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Basecamp'], meta: { name: 'Basecamp' } }
    /**
     * Find zero or one Basecamp that matches the filter.
     * @param {BasecampFindUniqueArgs} args - Arguments to find a Basecamp
     * @example
     * // Get one Basecamp
     * const basecamp = await prisma.basecamp.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BasecampFindUniqueArgs>(args: SelectSubset<T, BasecampFindUniqueArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Basecamp that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BasecampFindUniqueOrThrowArgs} args - Arguments to find a Basecamp
     * @example
     * // Get one Basecamp
     * const basecamp = await prisma.basecamp.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BasecampFindUniqueOrThrowArgs>(args: SelectSubset<T, BasecampFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Basecamp that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampFindFirstArgs} args - Arguments to find a Basecamp
     * @example
     * // Get one Basecamp
     * const basecamp = await prisma.basecamp.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BasecampFindFirstArgs>(args?: SelectSubset<T, BasecampFindFirstArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Basecamp that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampFindFirstOrThrowArgs} args - Arguments to find a Basecamp
     * @example
     * // Get one Basecamp
     * const basecamp = await prisma.basecamp.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BasecampFindFirstOrThrowArgs>(args?: SelectSubset<T, BasecampFindFirstOrThrowArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Basecamps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Basecamps
     * const basecamps = await prisma.basecamp.findMany()
     * 
     * // Get first 10 Basecamps
     * const basecamps = await prisma.basecamp.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const basecampWithIdOnly = await prisma.basecamp.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BasecampFindManyArgs>(args?: SelectSubset<T, BasecampFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Basecamp.
     * @param {BasecampCreateArgs} args - Arguments to create a Basecamp.
     * @example
     * // Create one Basecamp
     * const Basecamp = await prisma.basecamp.create({
     *   data: {
     *     // ... data to create a Basecamp
     *   }
     * })
     * 
     */
    create<T extends BasecampCreateArgs>(args: SelectSubset<T, BasecampCreateArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Basecamps.
     * @param {BasecampCreateManyArgs} args - Arguments to create many Basecamps.
     * @example
     * // Create many Basecamps
     * const basecamp = await prisma.basecamp.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BasecampCreateManyArgs>(args?: SelectSubset<T, BasecampCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Basecamps and returns the data saved in the database.
     * @param {BasecampCreateManyAndReturnArgs} args - Arguments to create many Basecamps.
     * @example
     * // Create many Basecamps
     * const basecamp = await prisma.basecamp.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Basecamps and only return the `id`
     * const basecampWithIdOnly = await prisma.basecamp.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BasecampCreateManyAndReturnArgs>(args?: SelectSubset<T, BasecampCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Basecamp.
     * @param {BasecampDeleteArgs} args - Arguments to delete one Basecamp.
     * @example
     * // Delete one Basecamp
     * const Basecamp = await prisma.basecamp.delete({
     *   where: {
     *     // ... filter to delete one Basecamp
     *   }
     * })
     * 
     */
    delete<T extends BasecampDeleteArgs>(args: SelectSubset<T, BasecampDeleteArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Basecamp.
     * @param {BasecampUpdateArgs} args - Arguments to update one Basecamp.
     * @example
     * // Update one Basecamp
     * const basecamp = await prisma.basecamp.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BasecampUpdateArgs>(args: SelectSubset<T, BasecampUpdateArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Basecamps.
     * @param {BasecampDeleteManyArgs} args - Arguments to filter Basecamps to delete.
     * @example
     * // Delete a few Basecamps
     * const { count } = await prisma.basecamp.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BasecampDeleteManyArgs>(args?: SelectSubset<T, BasecampDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Basecamps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Basecamps
     * const basecamp = await prisma.basecamp.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BasecampUpdateManyArgs>(args: SelectSubset<T, BasecampUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Basecamps and returns the data updated in the database.
     * @param {BasecampUpdateManyAndReturnArgs} args - Arguments to update many Basecamps.
     * @example
     * // Update many Basecamps
     * const basecamp = await prisma.basecamp.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Basecamps and only return the `id`
     * const basecampWithIdOnly = await prisma.basecamp.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BasecampUpdateManyAndReturnArgs>(args: SelectSubset<T, BasecampUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Basecamp.
     * @param {BasecampUpsertArgs} args - Arguments to update or create a Basecamp.
     * @example
     * // Update or create a Basecamp
     * const basecamp = await prisma.basecamp.upsert({
     *   create: {
     *     // ... data to create a Basecamp
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Basecamp we want to update
     *   }
     * })
     */
    upsert<T extends BasecampUpsertArgs>(args: SelectSubset<T, BasecampUpsertArgs<ExtArgs>>): Prisma__BasecampClient<$Result.GetResult<Prisma.$BasecampPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Basecamps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampCountArgs} args - Arguments to filter Basecamps to count.
     * @example
     * // Count the number of Basecamps
     * const count = await prisma.basecamp.count({
     *   where: {
     *     // ... the filter for the Basecamps we want to count
     *   }
     * })
    **/
    count<T extends BasecampCountArgs>(
      args?: Subset<T, BasecampCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BasecampCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Basecamp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BasecampAggregateArgs>(args: Subset<T, BasecampAggregateArgs>): Prisma.PrismaPromise<GetBasecampAggregateType<T>>

    /**
     * Group by Basecamp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BasecampGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BasecampGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BasecampGroupByArgs['orderBy'] }
        : { orderBy?: BasecampGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BasecampGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBasecampGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Basecamp model
   */
  readonly fields: BasecampFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Basecamp.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BasecampClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Basecamp model
   */
  interface BasecampFieldRefs {
    readonly id: FieldRef<"Basecamp", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"Basecamp", 'String'>
    readonly nama: FieldRef<"Basecamp", 'String'>
    readonly alamat: FieldRef<"Basecamp", 'String'>
    readonly provinsi: FieldRef<"Basecamp", 'String'>
    readonly kabupaten: FieldRef<"Basecamp", 'String'>
    readonly kecamatan: FieldRef<"Basecamp", 'String'>
    readonly dusun: FieldRef<"Basecamp", 'String'>
    readonly kapasitas: FieldRef<"Basecamp", 'Int'>
    readonly penanggungJawab: FieldRef<"Basecamp", 'String'>
    readonly noHp: FieldRef<"Basecamp", 'String'>
    readonly status: FieldRef<"Basecamp", 'StatusBasecamp'>
    readonly createdAt: FieldRef<"Basecamp", 'DateTime'>
    readonly updatedAt: FieldRef<"Basecamp", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Basecamp findUnique
   */
  export type BasecampFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * Filter, which Basecamp to fetch.
     */
    where: BasecampWhereUniqueInput
  }

  /**
   * Basecamp findUniqueOrThrow
   */
  export type BasecampFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * Filter, which Basecamp to fetch.
     */
    where: BasecampWhereUniqueInput
  }

  /**
   * Basecamp findFirst
   */
  export type BasecampFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * Filter, which Basecamp to fetch.
     */
    where?: BasecampWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Basecamps to fetch.
     */
    orderBy?: BasecampOrderByWithRelationInput | BasecampOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Basecamps.
     */
    cursor?: BasecampWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Basecamps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Basecamps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Basecamps.
     */
    distinct?: BasecampScalarFieldEnum | BasecampScalarFieldEnum[]
  }

  /**
   * Basecamp findFirstOrThrow
   */
  export type BasecampFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * Filter, which Basecamp to fetch.
     */
    where?: BasecampWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Basecamps to fetch.
     */
    orderBy?: BasecampOrderByWithRelationInput | BasecampOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Basecamps.
     */
    cursor?: BasecampWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Basecamps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Basecamps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Basecamps.
     */
    distinct?: BasecampScalarFieldEnum | BasecampScalarFieldEnum[]
  }

  /**
   * Basecamp findMany
   */
  export type BasecampFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * Filter, which Basecamps to fetch.
     */
    where?: BasecampWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Basecamps to fetch.
     */
    orderBy?: BasecampOrderByWithRelationInput | BasecampOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Basecamps.
     */
    cursor?: BasecampWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Basecamps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Basecamps.
     */
    skip?: number
    distinct?: BasecampScalarFieldEnum | BasecampScalarFieldEnum[]
  }

  /**
   * Basecamp create
   */
  export type BasecampCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * The data needed to create a Basecamp.
     */
    data: XOR<BasecampCreateInput, BasecampUncheckedCreateInput>
  }

  /**
   * Basecamp createMany
   */
  export type BasecampCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Basecamps.
     */
    data: BasecampCreateManyInput | BasecampCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Basecamp createManyAndReturn
   */
  export type BasecampCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * The data used to create many Basecamps.
     */
    data: BasecampCreateManyInput | BasecampCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Basecamp update
   */
  export type BasecampUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * The data needed to update a Basecamp.
     */
    data: XOR<BasecampUpdateInput, BasecampUncheckedUpdateInput>
    /**
     * Choose, which Basecamp to update.
     */
    where: BasecampWhereUniqueInput
  }

  /**
   * Basecamp updateMany
   */
  export type BasecampUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Basecamps.
     */
    data: XOR<BasecampUpdateManyMutationInput, BasecampUncheckedUpdateManyInput>
    /**
     * Filter which Basecamps to update
     */
    where?: BasecampWhereInput
    /**
     * Limit how many Basecamps to update.
     */
    limit?: number
  }

  /**
   * Basecamp updateManyAndReturn
   */
  export type BasecampUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * The data used to update Basecamps.
     */
    data: XOR<BasecampUpdateManyMutationInput, BasecampUncheckedUpdateManyInput>
    /**
     * Filter which Basecamps to update
     */
    where?: BasecampWhereInput
    /**
     * Limit how many Basecamps to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Basecamp upsert
   */
  export type BasecampUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * The filter to search for the Basecamp to update in case it exists.
     */
    where: BasecampWhereUniqueInput
    /**
     * In case the Basecamp found by the `where` argument doesn't exist, create a new Basecamp with this data.
     */
    create: XOR<BasecampCreateInput, BasecampUncheckedCreateInput>
    /**
     * In case the Basecamp was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BasecampUpdateInput, BasecampUncheckedUpdateInput>
  }

  /**
   * Basecamp delete
   */
  export type BasecampDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
    /**
     * Filter which Basecamp to delete.
     */
    where: BasecampWhereUniqueInput
  }

  /**
   * Basecamp deleteMany
   */
  export type BasecampDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Basecamps to delete
     */
    where?: BasecampWhereInput
    /**
     * Limit how many Basecamps to delete.
     */
    limit?: number
  }

  /**
   * Basecamp without action
   */
  export type BasecampDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Basecamp
     */
    select?: BasecampSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Basecamp
     */
    omit?: BasecampOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BasecampInclude<ExtArgs> | null
  }


  /**
   * Model DelegasiSafariRamadan
   */

  export type AggregateDelegasiSafariRamadan = {
    _count: DelegasiSafariRamadanCountAggregateOutputType | null
    _min: DelegasiSafariRamadanMinAggregateOutputType | null
    _max: DelegasiSafariRamadanMaxAggregateOutputType | null
  }

  export type DelegasiSafariRamadanMinAggregateOutputType = {
    id: string | null
    namaDelegasi: string | null
    panitiaSafariDaerahId: string | null
    titikDakwah: string | null
    titikMukim: string | null
    namaMediator: string | null
    asalDaerah: string | null
    jenisPondok: $Enums.JenisPondok | null
    himpunanPelajar: string | null
    unitPondok: string | null
    kamar: string | null
    dusun: string | null
    rtRw: string | null
    desa: string | null
    kecamatan: string | null
    kabupatenKota: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DelegasiSafariRamadanMaxAggregateOutputType = {
    id: string | null
    namaDelegasi: string | null
    panitiaSafariDaerahId: string | null
    titikDakwah: string | null
    titikMukim: string | null
    namaMediator: string | null
    asalDaerah: string | null
    jenisPondok: $Enums.JenisPondok | null
    himpunanPelajar: string | null
    unitPondok: string | null
    kamar: string | null
    dusun: string | null
    rtRw: string | null
    desa: string | null
    kecamatan: string | null
    kabupatenKota: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DelegasiSafariRamadanCountAggregateOutputType = {
    id: number
    namaDelegasi: number
    panitiaSafariDaerahId: number
    titikDakwah: number
    titikMukim: number
    namaMediator: number
    asalDaerah: number
    jenisPondok: number
    himpunanPelajar: number
    unitPondok: number
    kamar: number
    dusun: number
    rtRw: number
    desa: number
    kecamatan: number
    kabupatenKota: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DelegasiSafariRamadanMinAggregateInputType = {
    id?: true
    namaDelegasi?: true
    panitiaSafariDaerahId?: true
    titikDakwah?: true
    titikMukim?: true
    namaMediator?: true
    asalDaerah?: true
    jenisPondok?: true
    himpunanPelajar?: true
    unitPondok?: true
    kamar?: true
    dusun?: true
    rtRw?: true
    desa?: true
    kecamatan?: true
    kabupatenKota?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DelegasiSafariRamadanMaxAggregateInputType = {
    id?: true
    namaDelegasi?: true
    panitiaSafariDaerahId?: true
    titikDakwah?: true
    titikMukim?: true
    namaMediator?: true
    asalDaerah?: true
    jenisPondok?: true
    himpunanPelajar?: true
    unitPondok?: true
    kamar?: true
    dusun?: true
    rtRw?: true
    desa?: true
    kecamatan?: true
    kabupatenKota?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DelegasiSafariRamadanCountAggregateInputType = {
    id?: true
    namaDelegasi?: true
    panitiaSafariDaerahId?: true
    titikDakwah?: true
    titikMukim?: true
    namaMediator?: true
    asalDaerah?: true
    jenisPondok?: true
    himpunanPelajar?: true
    unitPondok?: true
    kamar?: true
    dusun?: true
    rtRw?: true
    desa?: true
    kecamatan?: true
    kabupatenKota?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DelegasiSafariRamadanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DelegasiSafariRamadan to aggregate.
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelegasiSafariRamadans to fetch.
     */
    orderBy?: DelegasiSafariRamadanOrderByWithRelationInput | DelegasiSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DelegasiSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelegasiSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelegasiSafariRamadans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DelegasiSafariRamadans
    **/
    _count?: true | DelegasiSafariRamadanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DelegasiSafariRamadanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DelegasiSafariRamadanMaxAggregateInputType
  }

  export type GetDelegasiSafariRamadanAggregateType<T extends DelegasiSafariRamadanAggregateArgs> = {
        [P in keyof T & keyof AggregateDelegasiSafariRamadan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDelegasiSafariRamadan[P]>
      : GetScalarType<T[P], AggregateDelegasiSafariRamadan[P]>
  }




  export type DelegasiSafariRamadanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DelegasiSafariRamadanWhereInput
    orderBy?: DelegasiSafariRamadanOrderByWithAggregationInput | DelegasiSafariRamadanOrderByWithAggregationInput[]
    by: DelegasiSafariRamadanScalarFieldEnum[] | DelegasiSafariRamadanScalarFieldEnum
    having?: DelegasiSafariRamadanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DelegasiSafariRamadanCountAggregateInputType | true
    _min?: DelegasiSafariRamadanMinAggregateInputType
    _max?: DelegasiSafariRamadanMaxAggregateInputType
  }

  export type DelegasiSafariRamadanGroupByOutputType = {
    id: string
    namaDelegasi: string
    panitiaSafariDaerahId: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah: string | null
    jenisPondok: $Enums.JenisPondok | null
    himpunanPelajar: string | null
    unitPondok: string | null
    kamar: string | null
    dusun: string | null
    rtRw: string | null
    desa: string | null
    kecamatan: string | null
    kabupatenKota: string | null
    createdAt: Date
    updatedAt: Date
    _count: DelegasiSafariRamadanCountAggregateOutputType | null
    _min: DelegasiSafariRamadanMinAggregateOutputType | null
    _max: DelegasiSafariRamadanMaxAggregateOutputType | null
  }

  type GetDelegasiSafariRamadanGroupByPayload<T extends DelegasiSafariRamadanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DelegasiSafariRamadanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DelegasiSafariRamadanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DelegasiSafariRamadanGroupByOutputType[P]>
            : GetScalarType<T[P], DelegasiSafariRamadanGroupByOutputType[P]>
        }
      >
    >


  export type DelegasiSafariRamadanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    namaDelegasi?: boolean
    panitiaSafariDaerahId?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    namaMediator?: boolean
    asalDaerah?: boolean
    jenisPondok?: boolean
    himpunanPelajar?: boolean
    unitPondok?: boolean
    kamar?: boolean
    dusun?: boolean
    rtRw?: boolean
    desa?: boolean
    kecamatan?: boolean
    kabupatenKota?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["delegasiSafariRamadan"]>

  export type DelegasiSafariRamadanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    namaDelegasi?: boolean
    panitiaSafariDaerahId?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    namaMediator?: boolean
    asalDaerah?: boolean
    jenisPondok?: boolean
    himpunanPelajar?: boolean
    unitPondok?: boolean
    kamar?: boolean
    dusun?: boolean
    rtRw?: boolean
    desa?: boolean
    kecamatan?: boolean
    kabupatenKota?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["delegasiSafariRamadan"]>

  export type DelegasiSafariRamadanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    namaDelegasi?: boolean
    panitiaSafariDaerahId?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    namaMediator?: boolean
    asalDaerah?: boolean
    jenisPondok?: boolean
    himpunanPelajar?: boolean
    unitPondok?: boolean
    kamar?: boolean
    dusun?: boolean
    rtRw?: boolean
    desa?: boolean
    kecamatan?: boolean
    kabupatenKota?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["delegasiSafariRamadan"]>

  export type DelegasiSafariRamadanSelectScalar = {
    id?: boolean
    namaDelegasi?: boolean
    panitiaSafariDaerahId?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    namaMediator?: boolean
    asalDaerah?: boolean
    jenisPondok?: boolean
    himpunanPelajar?: boolean
    unitPondok?: boolean
    kamar?: boolean
    dusun?: boolean
    rtRw?: boolean
    desa?: boolean
    kecamatan?: boolean
    kabupatenKota?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DelegasiSafariRamadanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "namaDelegasi" | "panitiaSafariDaerahId" | "titikDakwah" | "titikMukim" | "namaMediator" | "asalDaerah" | "jenisPondok" | "himpunanPelajar" | "unitPondok" | "kamar" | "dusun" | "rtRw" | "desa" | "kecamatan" | "kabupatenKota" | "createdAt" | "updatedAt", ExtArgs["result"]["delegasiSafariRamadan"]>
  export type DelegasiSafariRamadanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type DelegasiSafariRamadanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type DelegasiSafariRamadanIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $DelegasiSafariRamadanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DelegasiSafariRamadan"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      namaDelegasi: string
      panitiaSafariDaerahId: string
      titikDakwah: string
      titikMukim: string
      namaMediator: string
      asalDaerah: string | null
      jenisPondok: $Enums.JenisPondok | null
      himpunanPelajar: string | null
      unitPondok: string | null
      kamar: string | null
      dusun: string | null
      rtRw: string | null
      desa: string | null
      kecamatan: string | null
      kabupatenKota: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["delegasiSafariRamadan"]>
    composites: {}
  }

  type DelegasiSafariRamadanGetPayload<S extends boolean | null | undefined | DelegasiSafariRamadanDefaultArgs> = $Result.GetResult<Prisma.$DelegasiSafariRamadanPayload, S>

  type DelegasiSafariRamadanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DelegasiSafariRamadanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DelegasiSafariRamadanCountAggregateInputType | true
    }

  export interface DelegasiSafariRamadanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DelegasiSafariRamadan'], meta: { name: 'DelegasiSafariRamadan' } }
    /**
     * Find zero or one DelegasiSafariRamadan that matches the filter.
     * @param {DelegasiSafariRamadanFindUniqueArgs} args - Arguments to find a DelegasiSafariRamadan
     * @example
     * // Get one DelegasiSafariRamadan
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DelegasiSafariRamadanFindUniqueArgs>(args: SelectSubset<T, DelegasiSafariRamadanFindUniqueArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DelegasiSafariRamadan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DelegasiSafariRamadanFindUniqueOrThrowArgs} args - Arguments to find a DelegasiSafariRamadan
     * @example
     * // Get one DelegasiSafariRamadan
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DelegasiSafariRamadanFindUniqueOrThrowArgs>(args: SelectSubset<T, DelegasiSafariRamadanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DelegasiSafariRamadan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanFindFirstArgs} args - Arguments to find a DelegasiSafariRamadan
     * @example
     * // Get one DelegasiSafariRamadan
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DelegasiSafariRamadanFindFirstArgs>(args?: SelectSubset<T, DelegasiSafariRamadanFindFirstArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DelegasiSafariRamadan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanFindFirstOrThrowArgs} args - Arguments to find a DelegasiSafariRamadan
     * @example
     * // Get one DelegasiSafariRamadan
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DelegasiSafariRamadanFindFirstOrThrowArgs>(args?: SelectSubset<T, DelegasiSafariRamadanFindFirstOrThrowArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DelegasiSafariRamadans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DelegasiSafariRamadans
     * const delegasiSafariRamadans = await prisma.delegasiSafariRamadan.findMany()
     * 
     * // Get first 10 DelegasiSafariRamadans
     * const delegasiSafariRamadans = await prisma.delegasiSafariRamadan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const delegasiSafariRamadanWithIdOnly = await prisma.delegasiSafariRamadan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DelegasiSafariRamadanFindManyArgs>(args?: SelectSubset<T, DelegasiSafariRamadanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DelegasiSafariRamadan.
     * @param {DelegasiSafariRamadanCreateArgs} args - Arguments to create a DelegasiSafariRamadan.
     * @example
     * // Create one DelegasiSafariRamadan
     * const DelegasiSafariRamadan = await prisma.delegasiSafariRamadan.create({
     *   data: {
     *     // ... data to create a DelegasiSafariRamadan
     *   }
     * })
     * 
     */
    create<T extends DelegasiSafariRamadanCreateArgs>(args: SelectSubset<T, DelegasiSafariRamadanCreateArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DelegasiSafariRamadans.
     * @param {DelegasiSafariRamadanCreateManyArgs} args - Arguments to create many DelegasiSafariRamadans.
     * @example
     * // Create many DelegasiSafariRamadans
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DelegasiSafariRamadanCreateManyArgs>(args?: SelectSubset<T, DelegasiSafariRamadanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DelegasiSafariRamadans and returns the data saved in the database.
     * @param {DelegasiSafariRamadanCreateManyAndReturnArgs} args - Arguments to create many DelegasiSafariRamadans.
     * @example
     * // Create many DelegasiSafariRamadans
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DelegasiSafariRamadans and only return the `id`
     * const delegasiSafariRamadanWithIdOnly = await prisma.delegasiSafariRamadan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DelegasiSafariRamadanCreateManyAndReturnArgs>(args?: SelectSubset<T, DelegasiSafariRamadanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DelegasiSafariRamadan.
     * @param {DelegasiSafariRamadanDeleteArgs} args - Arguments to delete one DelegasiSafariRamadan.
     * @example
     * // Delete one DelegasiSafariRamadan
     * const DelegasiSafariRamadan = await prisma.delegasiSafariRamadan.delete({
     *   where: {
     *     // ... filter to delete one DelegasiSafariRamadan
     *   }
     * })
     * 
     */
    delete<T extends DelegasiSafariRamadanDeleteArgs>(args: SelectSubset<T, DelegasiSafariRamadanDeleteArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DelegasiSafariRamadan.
     * @param {DelegasiSafariRamadanUpdateArgs} args - Arguments to update one DelegasiSafariRamadan.
     * @example
     * // Update one DelegasiSafariRamadan
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DelegasiSafariRamadanUpdateArgs>(args: SelectSubset<T, DelegasiSafariRamadanUpdateArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DelegasiSafariRamadans.
     * @param {DelegasiSafariRamadanDeleteManyArgs} args - Arguments to filter DelegasiSafariRamadans to delete.
     * @example
     * // Delete a few DelegasiSafariRamadans
     * const { count } = await prisma.delegasiSafariRamadan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DelegasiSafariRamadanDeleteManyArgs>(args?: SelectSubset<T, DelegasiSafariRamadanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DelegasiSafariRamadans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DelegasiSafariRamadans
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DelegasiSafariRamadanUpdateManyArgs>(args: SelectSubset<T, DelegasiSafariRamadanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DelegasiSafariRamadans and returns the data updated in the database.
     * @param {DelegasiSafariRamadanUpdateManyAndReturnArgs} args - Arguments to update many DelegasiSafariRamadans.
     * @example
     * // Update many DelegasiSafariRamadans
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DelegasiSafariRamadans and only return the `id`
     * const delegasiSafariRamadanWithIdOnly = await prisma.delegasiSafariRamadan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DelegasiSafariRamadanUpdateManyAndReturnArgs>(args: SelectSubset<T, DelegasiSafariRamadanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DelegasiSafariRamadan.
     * @param {DelegasiSafariRamadanUpsertArgs} args - Arguments to update or create a DelegasiSafariRamadan.
     * @example
     * // Update or create a DelegasiSafariRamadan
     * const delegasiSafariRamadan = await prisma.delegasiSafariRamadan.upsert({
     *   create: {
     *     // ... data to create a DelegasiSafariRamadan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DelegasiSafariRamadan we want to update
     *   }
     * })
     */
    upsert<T extends DelegasiSafariRamadanUpsertArgs>(args: SelectSubset<T, DelegasiSafariRamadanUpsertArgs<ExtArgs>>): Prisma__DelegasiSafariRamadanClient<$Result.GetResult<Prisma.$DelegasiSafariRamadanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DelegasiSafariRamadans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanCountArgs} args - Arguments to filter DelegasiSafariRamadans to count.
     * @example
     * // Count the number of DelegasiSafariRamadans
     * const count = await prisma.delegasiSafariRamadan.count({
     *   where: {
     *     // ... the filter for the DelegasiSafariRamadans we want to count
     *   }
     * })
    **/
    count<T extends DelegasiSafariRamadanCountArgs>(
      args?: Subset<T, DelegasiSafariRamadanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DelegasiSafariRamadanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DelegasiSafariRamadan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DelegasiSafariRamadanAggregateArgs>(args: Subset<T, DelegasiSafariRamadanAggregateArgs>): Prisma.PrismaPromise<GetDelegasiSafariRamadanAggregateType<T>>

    /**
     * Group by DelegasiSafariRamadan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DelegasiSafariRamadanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DelegasiSafariRamadanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DelegasiSafariRamadanGroupByArgs['orderBy'] }
        : { orderBy?: DelegasiSafariRamadanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DelegasiSafariRamadanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDelegasiSafariRamadanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DelegasiSafariRamadan model
   */
  readonly fields: DelegasiSafariRamadanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DelegasiSafariRamadan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DelegasiSafariRamadanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DelegasiSafariRamadan model
   */
  interface DelegasiSafariRamadanFieldRefs {
    readonly id: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly namaDelegasi: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly titikDakwah: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly titikMukim: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly namaMediator: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly asalDaerah: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly jenisPondok: FieldRef<"DelegasiSafariRamadan", 'JenisPondok'>
    readonly himpunanPelajar: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly unitPondok: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly kamar: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly dusun: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly rtRw: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly desa: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly kecamatan: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly kabupatenKota: FieldRef<"DelegasiSafariRamadan", 'String'>
    readonly createdAt: FieldRef<"DelegasiSafariRamadan", 'DateTime'>
    readonly updatedAt: FieldRef<"DelegasiSafariRamadan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DelegasiSafariRamadan findUnique
   */
  export type DelegasiSafariRamadanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * Filter, which DelegasiSafariRamadan to fetch.
     */
    where: DelegasiSafariRamadanWhereUniqueInput
  }

  /**
   * DelegasiSafariRamadan findUniqueOrThrow
   */
  export type DelegasiSafariRamadanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * Filter, which DelegasiSafariRamadan to fetch.
     */
    where: DelegasiSafariRamadanWhereUniqueInput
  }

  /**
   * DelegasiSafariRamadan findFirst
   */
  export type DelegasiSafariRamadanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * Filter, which DelegasiSafariRamadan to fetch.
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelegasiSafariRamadans to fetch.
     */
    orderBy?: DelegasiSafariRamadanOrderByWithRelationInput | DelegasiSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DelegasiSafariRamadans.
     */
    cursor?: DelegasiSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelegasiSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelegasiSafariRamadans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DelegasiSafariRamadans.
     */
    distinct?: DelegasiSafariRamadanScalarFieldEnum | DelegasiSafariRamadanScalarFieldEnum[]
  }

  /**
   * DelegasiSafariRamadan findFirstOrThrow
   */
  export type DelegasiSafariRamadanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * Filter, which DelegasiSafariRamadan to fetch.
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelegasiSafariRamadans to fetch.
     */
    orderBy?: DelegasiSafariRamadanOrderByWithRelationInput | DelegasiSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DelegasiSafariRamadans.
     */
    cursor?: DelegasiSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelegasiSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelegasiSafariRamadans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DelegasiSafariRamadans.
     */
    distinct?: DelegasiSafariRamadanScalarFieldEnum | DelegasiSafariRamadanScalarFieldEnum[]
  }

  /**
   * DelegasiSafariRamadan findMany
   */
  export type DelegasiSafariRamadanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * Filter, which DelegasiSafariRamadans to fetch.
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DelegasiSafariRamadans to fetch.
     */
    orderBy?: DelegasiSafariRamadanOrderByWithRelationInput | DelegasiSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DelegasiSafariRamadans.
     */
    cursor?: DelegasiSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DelegasiSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DelegasiSafariRamadans.
     */
    skip?: number
    distinct?: DelegasiSafariRamadanScalarFieldEnum | DelegasiSafariRamadanScalarFieldEnum[]
  }

  /**
   * DelegasiSafariRamadan create
   */
  export type DelegasiSafariRamadanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * The data needed to create a DelegasiSafariRamadan.
     */
    data: XOR<DelegasiSafariRamadanCreateInput, DelegasiSafariRamadanUncheckedCreateInput>
  }

  /**
   * DelegasiSafariRamadan createMany
   */
  export type DelegasiSafariRamadanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DelegasiSafariRamadans.
     */
    data: DelegasiSafariRamadanCreateManyInput | DelegasiSafariRamadanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DelegasiSafariRamadan createManyAndReturn
   */
  export type DelegasiSafariRamadanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * The data used to create many DelegasiSafariRamadans.
     */
    data: DelegasiSafariRamadanCreateManyInput | DelegasiSafariRamadanCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DelegasiSafariRamadan update
   */
  export type DelegasiSafariRamadanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * The data needed to update a DelegasiSafariRamadan.
     */
    data: XOR<DelegasiSafariRamadanUpdateInput, DelegasiSafariRamadanUncheckedUpdateInput>
    /**
     * Choose, which DelegasiSafariRamadan to update.
     */
    where: DelegasiSafariRamadanWhereUniqueInput
  }

  /**
   * DelegasiSafariRamadan updateMany
   */
  export type DelegasiSafariRamadanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DelegasiSafariRamadans.
     */
    data: XOR<DelegasiSafariRamadanUpdateManyMutationInput, DelegasiSafariRamadanUncheckedUpdateManyInput>
    /**
     * Filter which DelegasiSafariRamadans to update
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * Limit how many DelegasiSafariRamadans to update.
     */
    limit?: number
  }

  /**
   * DelegasiSafariRamadan updateManyAndReturn
   */
  export type DelegasiSafariRamadanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * The data used to update DelegasiSafariRamadans.
     */
    data: XOR<DelegasiSafariRamadanUpdateManyMutationInput, DelegasiSafariRamadanUncheckedUpdateManyInput>
    /**
     * Filter which DelegasiSafariRamadans to update
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * Limit how many DelegasiSafariRamadans to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DelegasiSafariRamadan upsert
   */
  export type DelegasiSafariRamadanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * The filter to search for the DelegasiSafariRamadan to update in case it exists.
     */
    where: DelegasiSafariRamadanWhereUniqueInput
    /**
     * In case the DelegasiSafariRamadan found by the `where` argument doesn't exist, create a new DelegasiSafariRamadan with this data.
     */
    create: XOR<DelegasiSafariRamadanCreateInput, DelegasiSafariRamadanUncheckedCreateInput>
    /**
     * In case the DelegasiSafariRamadan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DelegasiSafariRamadanUpdateInput, DelegasiSafariRamadanUncheckedUpdateInput>
  }

  /**
   * DelegasiSafariRamadan delete
   */
  export type DelegasiSafariRamadanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
    /**
     * Filter which DelegasiSafariRamadan to delete.
     */
    where: DelegasiSafariRamadanWhereUniqueInput
  }

  /**
   * DelegasiSafariRamadan deleteMany
   */
  export type DelegasiSafariRamadanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DelegasiSafariRamadans to delete
     */
    where?: DelegasiSafariRamadanWhereInput
    /**
     * Limit how many DelegasiSafariRamadans to delete.
     */
    limit?: number
  }

  /**
   * DelegasiSafariRamadan without action
   */
  export type DelegasiSafariRamadanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DelegasiSafariRamadan
     */
    select?: DelegasiSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DelegasiSafariRamadan
     */
    omit?: DelegasiSafariRamadanOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DelegasiSafariRamadanInclude<ExtArgs> | null
  }


  /**
   * Model Akun
   */

  export type AggregateAkun = {
    _count: AkunCountAggregateOutputType | null
    _min: AkunMinAggregateOutputType | null
    _max: AkunMaxAggregateOutputType | null
  }

  export type AkunMinAggregateOutputType = {
    id: string | null
    nama: string | null
    email: string | null
    jenisAkun: $Enums.JenisAkun | null
    panitiaSafariDaerahId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AkunMaxAggregateOutputType = {
    id: string | null
    nama: string | null
    email: string | null
    jenisAkun: $Enums.JenisAkun | null
    panitiaSafariDaerahId: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AkunCountAggregateOutputType = {
    id: number
    nama: number
    email: number
    jenisAkun: number
    panitiaSafariDaerahId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AkunMinAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    jenisAkun?: true
    panitiaSafariDaerahId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AkunMaxAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    jenisAkun?: true
    panitiaSafariDaerahId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AkunCountAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    jenisAkun?: true
    panitiaSafariDaerahId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AkunAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Akun to aggregate.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Akuns
    **/
    _count?: true | AkunCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AkunMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AkunMaxAggregateInputType
  }

  export type GetAkunAggregateType<T extends AkunAggregateArgs> = {
        [P in keyof T & keyof AggregateAkun]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAkun[P]>
      : GetScalarType<T[P], AggregateAkun[P]>
  }




  export type AkunGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AkunWhereInput
    orderBy?: AkunOrderByWithAggregationInput | AkunOrderByWithAggregationInput[]
    by: AkunScalarFieldEnum[] | AkunScalarFieldEnum
    having?: AkunScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AkunCountAggregateInputType | true
    _min?: AkunMinAggregateInputType
    _max?: AkunMaxAggregateInputType
  }

  export type AkunGroupByOutputType = {
    id: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    panitiaSafariDaerahId: string | null
    createdAt: Date
    updatedAt: Date
    _count: AkunCountAggregateOutputType | null
    _min: AkunMinAggregateOutputType | null
    _max: AkunMaxAggregateOutputType | null
  }

  type GetAkunGroupByPayload<T extends AkunGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AkunGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AkunGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AkunGroupByOutputType[P]>
            : GetScalarType<T[P], AkunGroupByOutputType[P]>
        }
      >
    >


  export type AkunSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    email?: boolean
    jenisAkun?: boolean
    panitiaSafariDaerahId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | Akun$panitiaSafariDaerahArgs<ExtArgs>
  }, ExtArgs["result"]["akun"]>

  export type AkunSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    email?: boolean
    jenisAkun?: boolean
    panitiaSafariDaerahId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | Akun$panitiaSafariDaerahArgs<ExtArgs>
  }, ExtArgs["result"]["akun"]>

  export type AkunSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    email?: boolean
    jenisAkun?: boolean
    panitiaSafariDaerahId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | Akun$panitiaSafariDaerahArgs<ExtArgs>
  }, ExtArgs["result"]["akun"]>

  export type AkunSelectScalar = {
    id?: boolean
    nama?: boolean
    email?: boolean
    jenisAkun?: boolean
    panitiaSafariDaerahId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AkunOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "email" | "jenisAkun" | "panitiaSafariDaerahId" | "createdAt" | "updatedAt", ExtArgs["result"]["akun"]>
  export type AkunInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | Akun$panitiaSafariDaerahArgs<ExtArgs>
  }
  export type AkunIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | Akun$panitiaSafariDaerahArgs<ExtArgs>
  }
  export type AkunIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | Akun$panitiaSafariDaerahArgs<ExtArgs>
  }

  export type $AkunPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Akun"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nama: string
      email: string
      jenisAkun: $Enums.JenisAkun
      panitiaSafariDaerahId: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["akun"]>
    composites: {}
  }

  type AkunGetPayload<S extends boolean | null | undefined | AkunDefaultArgs> = $Result.GetResult<Prisma.$AkunPayload, S>

  type AkunCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AkunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AkunCountAggregateInputType | true
    }

  export interface AkunDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Akun'], meta: { name: 'Akun' } }
    /**
     * Find zero or one Akun that matches the filter.
     * @param {AkunFindUniqueArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AkunFindUniqueArgs>(args: SelectSubset<T, AkunFindUniqueArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Akun that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AkunFindUniqueOrThrowArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AkunFindUniqueOrThrowArgs>(args: SelectSubset<T, AkunFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Akun that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunFindFirstArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AkunFindFirstArgs>(args?: SelectSubset<T, AkunFindFirstArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Akun that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunFindFirstOrThrowArgs} args - Arguments to find a Akun
     * @example
     * // Get one Akun
     * const akun = await prisma.akun.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AkunFindFirstOrThrowArgs>(args?: SelectSubset<T, AkunFindFirstOrThrowArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Akuns that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Akuns
     * const akuns = await prisma.akun.findMany()
     * 
     * // Get first 10 Akuns
     * const akuns = await prisma.akun.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const akunWithIdOnly = await prisma.akun.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AkunFindManyArgs>(args?: SelectSubset<T, AkunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Akun.
     * @param {AkunCreateArgs} args - Arguments to create a Akun.
     * @example
     * // Create one Akun
     * const Akun = await prisma.akun.create({
     *   data: {
     *     // ... data to create a Akun
     *   }
     * })
     * 
     */
    create<T extends AkunCreateArgs>(args: SelectSubset<T, AkunCreateArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Akuns.
     * @param {AkunCreateManyArgs} args - Arguments to create many Akuns.
     * @example
     * // Create many Akuns
     * const akun = await prisma.akun.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AkunCreateManyArgs>(args?: SelectSubset<T, AkunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Akuns and returns the data saved in the database.
     * @param {AkunCreateManyAndReturnArgs} args - Arguments to create many Akuns.
     * @example
     * // Create many Akuns
     * const akun = await prisma.akun.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Akuns and only return the `id`
     * const akunWithIdOnly = await prisma.akun.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AkunCreateManyAndReturnArgs>(args?: SelectSubset<T, AkunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Akun.
     * @param {AkunDeleteArgs} args - Arguments to delete one Akun.
     * @example
     * // Delete one Akun
     * const Akun = await prisma.akun.delete({
     *   where: {
     *     // ... filter to delete one Akun
     *   }
     * })
     * 
     */
    delete<T extends AkunDeleteArgs>(args: SelectSubset<T, AkunDeleteArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Akun.
     * @param {AkunUpdateArgs} args - Arguments to update one Akun.
     * @example
     * // Update one Akun
     * const akun = await prisma.akun.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AkunUpdateArgs>(args: SelectSubset<T, AkunUpdateArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Akuns.
     * @param {AkunDeleteManyArgs} args - Arguments to filter Akuns to delete.
     * @example
     * // Delete a few Akuns
     * const { count } = await prisma.akun.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AkunDeleteManyArgs>(args?: SelectSubset<T, AkunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Akuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Akuns
     * const akun = await prisma.akun.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AkunUpdateManyArgs>(args: SelectSubset<T, AkunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Akuns and returns the data updated in the database.
     * @param {AkunUpdateManyAndReturnArgs} args - Arguments to update many Akuns.
     * @example
     * // Update many Akuns
     * const akun = await prisma.akun.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Akuns and only return the `id`
     * const akunWithIdOnly = await prisma.akun.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AkunUpdateManyAndReturnArgs>(args: SelectSubset<T, AkunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Akun.
     * @param {AkunUpsertArgs} args - Arguments to update or create a Akun.
     * @example
     * // Update or create a Akun
     * const akun = await prisma.akun.upsert({
     *   create: {
     *     // ... data to create a Akun
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Akun we want to update
     *   }
     * })
     */
    upsert<T extends AkunUpsertArgs>(args: SelectSubset<T, AkunUpsertArgs<ExtArgs>>): Prisma__AkunClient<$Result.GetResult<Prisma.$AkunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Akuns.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunCountArgs} args - Arguments to filter Akuns to count.
     * @example
     * // Count the number of Akuns
     * const count = await prisma.akun.count({
     *   where: {
     *     // ... the filter for the Akuns we want to count
     *   }
     * })
    **/
    count<T extends AkunCountArgs>(
      args?: Subset<T, AkunCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AkunCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Akun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AkunAggregateArgs>(args: Subset<T, AkunAggregateArgs>): Prisma.PrismaPromise<GetAkunAggregateType<T>>

    /**
     * Group by Akun.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AkunGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AkunGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AkunGroupByArgs['orderBy'] }
        : { orderBy?: AkunGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AkunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAkunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Akun model
   */
  readonly fields: AkunFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Akun.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AkunClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends Akun$panitiaSafariDaerahArgs<ExtArgs> = {}>(args?: Subset<T, Akun$panitiaSafariDaerahArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Akun model
   */
  interface AkunFieldRefs {
    readonly id: FieldRef<"Akun", 'String'>
    readonly nama: FieldRef<"Akun", 'String'>
    readonly email: FieldRef<"Akun", 'String'>
    readonly jenisAkun: FieldRef<"Akun", 'JenisAkun'>
    readonly panitiaSafariDaerahId: FieldRef<"Akun", 'String'>
    readonly createdAt: FieldRef<"Akun", 'DateTime'>
    readonly updatedAt: FieldRef<"Akun", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Akun findUnique
   */
  export type AkunFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun findUniqueOrThrow
   */
  export type AkunFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun findFirst
   */
  export type AkunFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Akuns.
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Akuns.
     */
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * Akun findFirstOrThrow
   */
  export type AkunFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akun to fetch.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Akuns.
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Akuns.
     */
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * Akun findMany
   */
  export type AkunFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter, which Akuns to fetch.
     */
    where?: AkunWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Akuns to fetch.
     */
    orderBy?: AkunOrderByWithRelationInput | AkunOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Akuns.
     */
    cursor?: AkunWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Akuns from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Akuns.
     */
    skip?: number
    distinct?: AkunScalarFieldEnum | AkunScalarFieldEnum[]
  }

  /**
   * Akun create
   */
  export type AkunCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * The data needed to create a Akun.
     */
    data: XOR<AkunCreateInput, AkunUncheckedCreateInput>
  }

  /**
   * Akun createMany
   */
  export type AkunCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Akuns.
     */
    data: AkunCreateManyInput | AkunCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Akun createManyAndReturn
   */
  export type AkunCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * The data used to create many Akuns.
     */
    data: AkunCreateManyInput | AkunCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Akun update
   */
  export type AkunUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * The data needed to update a Akun.
     */
    data: XOR<AkunUpdateInput, AkunUncheckedUpdateInput>
    /**
     * Choose, which Akun to update.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun updateMany
   */
  export type AkunUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Akuns.
     */
    data: XOR<AkunUpdateManyMutationInput, AkunUncheckedUpdateManyInput>
    /**
     * Filter which Akuns to update
     */
    where?: AkunWhereInput
    /**
     * Limit how many Akuns to update.
     */
    limit?: number
  }

  /**
   * Akun updateManyAndReturn
   */
  export type AkunUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * The data used to update Akuns.
     */
    data: XOR<AkunUpdateManyMutationInput, AkunUncheckedUpdateManyInput>
    /**
     * Filter which Akuns to update
     */
    where?: AkunWhereInput
    /**
     * Limit how many Akuns to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Akun upsert
   */
  export type AkunUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * The filter to search for the Akun to update in case it exists.
     */
    where: AkunWhereUniqueInput
    /**
     * In case the Akun found by the `where` argument doesn't exist, create a new Akun with this data.
     */
    create: XOR<AkunCreateInput, AkunUncheckedCreateInput>
    /**
     * In case the Akun was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AkunUpdateInput, AkunUncheckedUpdateInput>
  }

  /**
   * Akun delete
   */
  export type AkunDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
    /**
     * Filter which Akun to delete.
     */
    where: AkunWhereUniqueInput
  }

  /**
   * Akun deleteMany
   */
  export type AkunDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Akuns to delete
     */
    where?: AkunWhereInput
    /**
     * Limit how many Akuns to delete.
     */
    limit?: number
  }

  /**
   * Akun.panitiaSafariDaerah
   */
  export type Akun$panitiaSafariDaerahArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PanitiaSafariDaerah
     */
    select?: PanitiaSafariDaerahSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PanitiaSafariDaerah
     */
    omit?: PanitiaSafariDaerahOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PanitiaSafariDaerahInclude<ExtArgs> | null
    where?: PanitiaSafariDaerahWhereInput
  }

  /**
   * Akun without action
   */
  export type AkunDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Akun
     */
    select?: AkunSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Akun
     */
    omit?: AkunOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AkunInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: string | null
    action: string | null
    actorEmail: string | null
    entity: string | null
    entityId: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: string | null
    action: string | null
    actorEmail: string | null
    entity: string | null
    entityId: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    action: number
    actorEmail: number
    entity: number
    entityId: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type AuditLogMinAggregateInputType = {
    id?: true
    action?: true
    actorEmail?: true
    entity?: true
    entityId?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    action?: true
    actorEmail?: true
    entity?: true
    entityId?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    action?: true
    actorEmail?: true
    entity?: true
    entityId?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: string
    action: string
    actorEmail: string
    entity: string
    entityId: string
    metadata: JsonValue | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    actorEmail?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    actorEmail?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    action?: boolean
    actorEmail?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    action?: boolean
    actorEmail?: boolean
    entity?: boolean
    entityId?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "action" | "actorEmail" | "entity" | "entityId" | "metadata" | "createdAt", ExtArgs["result"]["auditLog"]>

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      action: string
      actorEmail: string
      entity: string
      entityId: string
      metadata: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs and returns the data updated in the database.
     * @param {AuditLogUpdateManyAndReturnArgs} args - Arguments to update many AuditLogs.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'String'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly actorEmail: FieldRef<"AuditLog", 'String'>
    readonly entity: FieldRef<"AuditLog", 'String'>
    readonly entityId: FieldRef<"AuditLog", 'String'>
    readonly metadata: FieldRef<"AuditLog", 'Json'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog updateManyAndReturn
   */
  export type AuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
  }


  /**
   * Model JurnalHarianSafariRamadan
   */

  export type AggregateJurnalHarianSafariRamadan = {
    _count: JurnalHarianSafariRamadanCountAggregateOutputType | null
    _avg: JurnalHarianSafariRamadanAvgAggregateOutputType | null
    _sum: JurnalHarianSafariRamadanSumAggregateOutputType | null
    _min: JurnalHarianSafariRamadanMinAggregateOutputType | null
    _max: JurnalHarianSafariRamadanMaxAggregateOutputType | null
  }

  export type JurnalHarianSafariRamadanAvgAggregateOutputType = {
    kultumJumlahJamaah: number | null
    jumlahSantriTpq: number | null
    kulsubJumlahJamaah: number | null
  }

  export type JurnalHarianSafariRamadanSumAggregateOutputType = {
    kultumJumlahJamaah: number | null
    jumlahSantriTpq: number | null
    kulsubJumlahJamaah: number | null
  }

  export type JurnalHarianSafariRamadanMinAggregateOutputType = {
    id: string | null
    delegasiId: string | null
    tanggal: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    kultumDilaksanakan: boolean | null
    kultumIsi: string | null
    kultumJumlahJamaah: number | null
    kultumCatatan: string | null
    muasyarohDilaksanakan: boolean | null
    muasyarohCatatan: string | null
    imamSubuh: boolean | null
    imamDzuhur: boolean | null
    imamAshar: boolean | null
    imamMaghrib: boolean | null
    imamIsya: boolean | null
    imamTarawihDilaksanakan: boolean | null
    mengajarTpqDilaksanakan: boolean | null
    jumlahSantriTpq: number | null
    pelajaranTpq: string | null
    ngajiKupingDilaksanakan: boolean | null
    ngajiKupingMateri: string | null
    kuliahSubuhDilaksanakan: boolean | null
    kulsubIsi: string | null
    kulsubJumlahJamaah: number | null
    kulsubCatatan: string | null
    ziarahMakamDilaksanakan: boolean | null
    ziarahCatatan: string | null
    baktiSosialDilaksanakan: boolean | null
    baktiSosialCatatan: string | null
    kegiatanPositifLain: string | null
    adaKendala: boolean | null
    kendalaCatatan: string | null
    catatanUmum: string | null
  }

  export type JurnalHarianSafariRamadanMaxAggregateOutputType = {
    id: string | null
    delegasiId: string | null
    tanggal: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    kultumDilaksanakan: boolean | null
    kultumIsi: string | null
    kultumJumlahJamaah: number | null
    kultumCatatan: string | null
    muasyarohDilaksanakan: boolean | null
    muasyarohCatatan: string | null
    imamSubuh: boolean | null
    imamDzuhur: boolean | null
    imamAshar: boolean | null
    imamMaghrib: boolean | null
    imamIsya: boolean | null
    imamTarawihDilaksanakan: boolean | null
    mengajarTpqDilaksanakan: boolean | null
    jumlahSantriTpq: number | null
    pelajaranTpq: string | null
    ngajiKupingDilaksanakan: boolean | null
    ngajiKupingMateri: string | null
    kuliahSubuhDilaksanakan: boolean | null
    kulsubIsi: string | null
    kulsubJumlahJamaah: number | null
    kulsubCatatan: string | null
    ziarahMakamDilaksanakan: boolean | null
    ziarahCatatan: string | null
    baktiSosialDilaksanakan: boolean | null
    baktiSosialCatatan: string | null
    kegiatanPositifLain: string | null
    adaKendala: boolean | null
    kendalaCatatan: string | null
    catatanUmum: string | null
  }

  export type JurnalHarianSafariRamadanCountAggregateOutputType = {
    id: number
    delegasiId: number
    tanggal: number
    createdAt: number
    updatedAt: number
    kultumDilaksanakan: number
    kultumIsi: number
    kultumJumlahJamaah: number
    kultumCatatan: number
    muasyarohDilaksanakan: number
    muasyarohCatatan: number
    imamSubuh: number
    imamDzuhur: number
    imamAshar: number
    imamMaghrib: number
    imamIsya: number
    imamTarawihDilaksanakan: number
    mengajarTpqDilaksanakan: number
    jumlahSantriTpq: number
    pelajaranTpq: number
    ngajiKupingDilaksanakan: number
    ngajiKupingMateri: number
    kuliahSubuhDilaksanakan: number
    kulsubIsi: number
    kulsubJumlahJamaah: number
    kulsubCatatan: number
    ziarahMakamDilaksanakan: number
    ziarahCatatan: number
    baktiSosialDilaksanakan: number
    baktiSosialCatatan: number
    kegiatanPositifLain: number
    adaKendala: number
    kendalaCatatan: number
    catatanUmum: number
    _all: number
  }


  export type JurnalHarianSafariRamadanAvgAggregateInputType = {
    kultumJumlahJamaah?: true
    jumlahSantriTpq?: true
    kulsubJumlahJamaah?: true
  }

  export type JurnalHarianSafariRamadanSumAggregateInputType = {
    kultumJumlahJamaah?: true
    jumlahSantriTpq?: true
    kulsubJumlahJamaah?: true
  }

  export type JurnalHarianSafariRamadanMinAggregateInputType = {
    id?: true
    delegasiId?: true
    tanggal?: true
    createdAt?: true
    updatedAt?: true
    kultumDilaksanakan?: true
    kultumIsi?: true
    kultumJumlahJamaah?: true
    kultumCatatan?: true
    muasyarohDilaksanakan?: true
    muasyarohCatatan?: true
    imamSubuh?: true
    imamDzuhur?: true
    imamAshar?: true
    imamMaghrib?: true
    imamIsya?: true
    imamTarawihDilaksanakan?: true
    mengajarTpqDilaksanakan?: true
    jumlahSantriTpq?: true
    pelajaranTpq?: true
    ngajiKupingDilaksanakan?: true
    ngajiKupingMateri?: true
    kuliahSubuhDilaksanakan?: true
    kulsubIsi?: true
    kulsubJumlahJamaah?: true
    kulsubCatatan?: true
    ziarahMakamDilaksanakan?: true
    ziarahCatatan?: true
    baktiSosialDilaksanakan?: true
    baktiSosialCatatan?: true
    kegiatanPositifLain?: true
    adaKendala?: true
    kendalaCatatan?: true
    catatanUmum?: true
  }

  export type JurnalHarianSafariRamadanMaxAggregateInputType = {
    id?: true
    delegasiId?: true
    tanggal?: true
    createdAt?: true
    updatedAt?: true
    kultumDilaksanakan?: true
    kultumIsi?: true
    kultumJumlahJamaah?: true
    kultumCatatan?: true
    muasyarohDilaksanakan?: true
    muasyarohCatatan?: true
    imamSubuh?: true
    imamDzuhur?: true
    imamAshar?: true
    imamMaghrib?: true
    imamIsya?: true
    imamTarawihDilaksanakan?: true
    mengajarTpqDilaksanakan?: true
    jumlahSantriTpq?: true
    pelajaranTpq?: true
    ngajiKupingDilaksanakan?: true
    ngajiKupingMateri?: true
    kuliahSubuhDilaksanakan?: true
    kulsubIsi?: true
    kulsubJumlahJamaah?: true
    kulsubCatatan?: true
    ziarahMakamDilaksanakan?: true
    ziarahCatatan?: true
    baktiSosialDilaksanakan?: true
    baktiSosialCatatan?: true
    kegiatanPositifLain?: true
    adaKendala?: true
    kendalaCatatan?: true
    catatanUmum?: true
  }

  export type JurnalHarianSafariRamadanCountAggregateInputType = {
    id?: true
    delegasiId?: true
    tanggal?: true
    createdAt?: true
    updatedAt?: true
    kultumDilaksanakan?: true
    kultumIsi?: true
    kultumJumlahJamaah?: true
    kultumCatatan?: true
    muasyarohDilaksanakan?: true
    muasyarohCatatan?: true
    imamSubuh?: true
    imamDzuhur?: true
    imamAshar?: true
    imamMaghrib?: true
    imamIsya?: true
    imamTarawihDilaksanakan?: true
    mengajarTpqDilaksanakan?: true
    jumlahSantriTpq?: true
    pelajaranTpq?: true
    ngajiKupingDilaksanakan?: true
    ngajiKupingMateri?: true
    kuliahSubuhDilaksanakan?: true
    kulsubIsi?: true
    kulsubJumlahJamaah?: true
    kulsubCatatan?: true
    ziarahMakamDilaksanakan?: true
    ziarahCatatan?: true
    baktiSosialDilaksanakan?: true
    baktiSosialCatatan?: true
    kegiatanPositifLain?: true
    adaKendala?: true
    kendalaCatatan?: true
    catatanUmum?: true
    _all?: true
  }

  export type JurnalHarianSafariRamadanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JurnalHarianSafariRamadan to aggregate.
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JurnalHarianSafariRamadans to fetch.
     */
    orderBy?: JurnalHarianSafariRamadanOrderByWithRelationInput | JurnalHarianSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: JurnalHarianSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JurnalHarianSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JurnalHarianSafariRamadans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned JurnalHarianSafariRamadans
    **/
    _count?: true | JurnalHarianSafariRamadanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: JurnalHarianSafariRamadanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: JurnalHarianSafariRamadanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: JurnalHarianSafariRamadanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: JurnalHarianSafariRamadanMaxAggregateInputType
  }

  export type GetJurnalHarianSafariRamadanAggregateType<T extends JurnalHarianSafariRamadanAggregateArgs> = {
        [P in keyof T & keyof AggregateJurnalHarianSafariRamadan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJurnalHarianSafariRamadan[P]>
      : GetScalarType<T[P], AggregateJurnalHarianSafariRamadan[P]>
  }




  export type JurnalHarianSafariRamadanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: JurnalHarianSafariRamadanWhereInput
    orderBy?: JurnalHarianSafariRamadanOrderByWithAggregationInput | JurnalHarianSafariRamadanOrderByWithAggregationInput[]
    by: JurnalHarianSafariRamadanScalarFieldEnum[] | JurnalHarianSafariRamadanScalarFieldEnum
    having?: JurnalHarianSafariRamadanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: JurnalHarianSafariRamadanCountAggregateInputType | true
    _avg?: JurnalHarianSafariRamadanAvgAggregateInputType
    _sum?: JurnalHarianSafariRamadanSumAggregateInputType
    _min?: JurnalHarianSafariRamadanMinAggregateInputType
    _max?: JurnalHarianSafariRamadanMaxAggregateInputType
  }

  export type JurnalHarianSafariRamadanGroupByOutputType = {
    id: string
    delegasiId: string
    tanggal: Date
    createdAt: Date
    updatedAt: Date
    kultumDilaksanakan: boolean
    kultumIsi: string | null
    kultumJumlahJamaah: number | null
    kultumCatatan: string | null
    muasyarohDilaksanakan: boolean
    muasyarohCatatan: string | null
    imamSubuh: boolean
    imamDzuhur: boolean
    imamAshar: boolean
    imamMaghrib: boolean
    imamIsya: boolean
    imamTarawihDilaksanakan: boolean
    mengajarTpqDilaksanakan: boolean
    jumlahSantriTpq: number | null
    pelajaranTpq: string | null
    ngajiKupingDilaksanakan: boolean
    ngajiKupingMateri: string | null
    kuliahSubuhDilaksanakan: boolean
    kulsubIsi: string | null
    kulsubJumlahJamaah: number | null
    kulsubCatatan: string | null
    ziarahMakamDilaksanakan: boolean
    ziarahCatatan: string | null
    baktiSosialDilaksanakan: boolean
    baktiSosialCatatan: string | null
    kegiatanPositifLain: string | null
    adaKendala: boolean
    kendalaCatatan: string | null
    catatanUmum: string | null
    _count: JurnalHarianSafariRamadanCountAggregateOutputType | null
    _avg: JurnalHarianSafariRamadanAvgAggregateOutputType | null
    _sum: JurnalHarianSafariRamadanSumAggregateOutputType | null
    _min: JurnalHarianSafariRamadanMinAggregateOutputType | null
    _max: JurnalHarianSafariRamadanMaxAggregateOutputType | null
  }

  type GetJurnalHarianSafariRamadanGroupByPayload<T extends JurnalHarianSafariRamadanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<JurnalHarianSafariRamadanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof JurnalHarianSafariRamadanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], JurnalHarianSafariRamadanGroupByOutputType[P]>
            : GetScalarType<T[P], JurnalHarianSafariRamadanGroupByOutputType[P]>
        }
      >
    >


  export type JurnalHarianSafariRamadanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    delegasiId?: boolean
    tanggal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kultumDilaksanakan?: boolean
    kultumIsi?: boolean
    kultumJumlahJamaah?: boolean
    kultumCatatan?: boolean
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: boolean
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: boolean
    pelajaranTpq?: boolean
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: boolean
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: boolean
    kulsubJumlahJamaah?: boolean
    kulsubCatatan?: boolean
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: boolean
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: boolean
    kegiatanPositifLain?: boolean
    adaKendala?: boolean
    kendalaCatatan?: boolean
    catatanUmum?: boolean
  }, ExtArgs["result"]["jurnalHarianSafariRamadan"]>

  export type JurnalHarianSafariRamadanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    delegasiId?: boolean
    tanggal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kultumDilaksanakan?: boolean
    kultumIsi?: boolean
    kultumJumlahJamaah?: boolean
    kultumCatatan?: boolean
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: boolean
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: boolean
    pelajaranTpq?: boolean
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: boolean
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: boolean
    kulsubJumlahJamaah?: boolean
    kulsubCatatan?: boolean
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: boolean
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: boolean
    kegiatanPositifLain?: boolean
    adaKendala?: boolean
    kendalaCatatan?: boolean
    catatanUmum?: boolean
  }, ExtArgs["result"]["jurnalHarianSafariRamadan"]>

  export type JurnalHarianSafariRamadanSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    delegasiId?: boolean
    tanggal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kultumDilaksanakan?: boolean
    kultumIsi?: boolean
    kultumJumlahJamaah?: boolean
    kultumCatatan?: boolean
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: boolean
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: boolean
    pelajaranTpq?: boolean
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: boolean
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: boolean
    kulsubJumlahJamaah?: boolean
    kulsubCatatan?: boolean
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: boolean
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: boolean
    kegiatanPositifLain?: boolean
    adaKendala?: boolean
    kendalaCatatan?: boolean
    catatanUmum?: boolean
  }, ExtArgs["result"]["jurnalHarianSafariRamadan"]>

  export type JurnalHarianSafariRamadanSelectScalar = {
    id?: boolean
    delegasiId?: boolean
    tanggal?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kultumDilaksanakan?: boolean
    kultumIsi?: boolean
    kultumJumlahJamaah?: boolean
    kultumCatatan?: boolean
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: boolean
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: boolean
    pelajaranTpq?: boolean
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: boolean
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: boolean
    kulsubJumlahJamaah?: boolean
    kulsubCatatan?: boolean
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: boolean
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: boolean
    kegiatanPositifLain?: boolean
    adaKendala?: boolean
    kendalaCatatan?: boolean
    catatanUmum?: boolean
  }

  export type JurnalHarianSafariRamadanOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "delegasiId" | "tanggal" | "createdAt" | "updatedAt" | "kultumDilaksanakan" | "kultumIsi" | "kultumJumlahJamaah" | "kultumCatatan" | "muasyarohDilaksanakan" | "muasyarohCatatan" | "imamSubuh" | "imamDzuhur" | "imamAshar" | "imamMaghrib" | "imamIsya" | "imamTarawihDilaksanakan" | "mengajarTpqDilaksanakan" | "jumlahSantriTpq" | "pelajaranTpq" | "ngajiKupingDilaksanakan" | "ngajiKupingMateri" | "kuliahSubuhDilaksanakan" | "kulsubIsi" | "kulsubJumlahJamaah" | "kulsubCatatan" | "ziarahMakamDilaksanakan" | "ziarahCatatan" | "baktiSosialDilaksanakan" | "baktiSosialCatatan" | "kegiatanPositifLain" | "adaKendala" | "kendalaCatatan" | "catatanUmum", ExtArgs["result"]["jurnalHarianSafariRamadan"]>

  export type $JurnalHarianSafariRamadanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "JurnalHarianSafariRamadan"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      delegasiId: string
      tanggal: Date
      createdAt: Date
      updatedAt: Date
      kultumDilaksanakan: boolean
      kultumIsi: string | null
      kultumJumlahJamaah: number | null
      kultumCatatan: string | null
      muasyarohDilaksanakan: boolean
      muasyarohCatatan: string | null
      imamSubuh: boolean
      imamDzuhur: boolean
      imamAshar: boolean
      imamMaghrib: boolean
      imamIsya: boolean
      imamTarawihDilaksanakan: boolean
      mengajarTpqDilaksanakan: boolean
      jumlahSantriTpq: number | null
      pelajaranTpq: string | null
      ngajiKupingDilaksanakan: boolean
      ngajiKupingMateri: string | null
      kuliahSubuhDilaksanakan: boolean
      kulsubIsi: string | null
      kulsubJumlahJamaah: number | null
      kulsubCatatan: string | null
      ziarahMakamDilaksanakan: boolean
      ziarahCatatan: string | null
      baktiSosialDilaksanakan: boolean
      baktiSosialCatatan: string | null
      kegiatanPositifLain: string | null
      adaKendala: boolean
      kendalaCatatan: string | null
      catatanUmum: string | null
    }, ExtArgs["result"]["jurnalHarianSafariRamadan"]>
    composites: {}
  }

  type JurnalHarianSafariRamadanGetPayload<S extends boolean | null | undefined | JurnalHarianSafariRamadanDefaultArgs> = $Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload, S>

  type JurnalHarianSafariRamadanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<JurnalHarianSafariRamadanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: JurnalHarianSafariRamadanCountAggregateInputType | true
    }

  export interface JurnalHarianSafariRamadanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['JurnalHarianSafariRamadan'], meta: { name: 'JurnalHarianSafariRamadan' } }
    /**
     * Find zero or one JurnalHarianSafariRamadan that matches the filter.
     * @param {JurnalHarianSafariRamadanFindUniqueArgs} args - Arguments to find a JurnalHarianSafariRamadan
     * @example
     * // Get one JurnalHarianSafariRamadan
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends JurnalHarianSafariRamadanFindUniqueArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanFindUniqueArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one JurnalHarianSafariRamadan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {JurnalHarianSafariRamadanFindUniqueOrThrowArgs} args - Arguments to find a JurnalHarianSafariRamadan
     * @example
     * // Get one JurnalHarianSafariRamadan
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends JurnalHarianSafariRamadanFindUniqueOrThrowArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JurnalHarianSafariRamadan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanFindFirstArgs} args - Arguments to find a JurnalHarianSafariRamadan
     * @example
     * // Get one JurnalHarianSafariRamadan
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends JurnalHarianSafariRamadanFindFirstArgs>(args?: SelectSubset<T, JurnalHarianSafariRamadanFindFirstArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first JurnalHarianSafariRamadan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanFindFirstOrThrowArgs} args - Arguments to find a JurnalHarianSafariRamadan
     * @example
     * // Get one JurnalHarianSafariRamadan
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends JurnalHarianSafariRamadanFindFirstOrThrowArgs>(args?: SelectSubset<T, JurnalHarianSafariRamadanFindFirstOrThrowArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more JurnalHarianSafariRamadans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all JurnalHarianSafariRamadans
     * const jurnalHarianSafariRamadans = await prisma.jurnalHarianSafariRamadan.findMany()
     * 
     * // Get first 10 JurnalHarianSafariRamadans
     * const jurnalHarianSafariRamadans = await prisma.jurnalHarianSafariRamadan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const jurnalHarianSafariRamadanWithIdOnly = await prisma.jurnalHarianSafariRamadan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends JurnalHarianSafariRamadanFindManyArgs>(args?: SelectSubset<T, JurnalHarianSafariRamadanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a JurnalHarianSafariRamadan.
     * @param {JurnalHarianSafariRamadanCreateArgs} args - Arguments to create a JurnalHarianSafariRamadan.
     * @example
     * // Create one JurnalHarianSafariRamadan
     * const JurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.create({
     *   data: {
     *     // ... data to create a JurnalHarianSafariRamadan
     *   }
     * })
     * 
     */
    create<T extends JurnalHarianSafariRamadanCreateArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanCreateArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many JurnalHarianSafariRamadans.
     * @param {JurnalHarianSafariRamadanCreateManyArgs} args - Arguments to create many JurnalHarianSafariRamadans.
     * @example
     * // Create many JurnalHarianSafariRamadans
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends JurnalHarianSafariRamadanCreateManyArgs>(args?: SelectSubset<T, JurnalHarianSafariRamadanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many JurnalHarianSafariRamadans and returns the data saved in the database.
     * @param {JurnalHarianSafariRamadanCreateManyAndReturnArgs} args - Arguments to create many JurnalHarianSafariRamadans.
     * @example
     * // Create many JurnalHarianSafariRamadans
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many JurnalHarianSafariRamadans and only return the `id`
     * const jurnalHarianSafariRamadanWithIdOnly = await prisma.jurnalHarianSafariRamadan.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends JurnalHarianSafariRamadanCreateManyAndReturnArgs>(args?: SelectSubset<T, JurnalHarianSafariRamadanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a JurnalHarianSafariRamadan.
     * @param {JurnalHarianSafariRamadanDeleteArgs} args - Arguments to delete one JurnalHarianSafariRamadan.
     * @example
     * // Delete one JurnalHarianSafariRamadan
     * const JurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.delete({
     *   where: {
     *     // ... filter to delete one JurnalHarianSafariRamadan
     *   }
     * })
     * 
     */
    delete<T extends JurnalHarianSafariRamadanDeleteArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanDeleteArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one JurnalHarianSafariRamadan.
     * @param {JurnalHarianSafariRamadanUpdateArgs} args - Arguments to update one JurnalHarianSafariRamadan.
     * @example
     * // Update one JurnalHarianSafariRamadan
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends JurnalHarianSafariRamadanUpdateArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanUpdateArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more JurnalHarianSafariRamadans.
     * @param {JurnalHarianSafariRamadanDeleteManyArgs} args - Arguments to filter JurnalHarianSafariRamadans to delete.
     * @example
     * // Delete a few JurnalHarianSafariRamadans
     * const { count } = await prisma.jurnalHarianSafariRamadan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends JurnalHarianSafariRamadanDeleteManyArgs>(args?: SelectSubset<T, JurnalHarianSafariRamadanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JurnalHarianSafariRamadans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many JurnalHarianSafariRamadans
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends JurnalHarianSafariRamadanUpdateManyArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more JurnalHarianSafariRamadans and returns the data updated in the database.
     * @param {JurnalHarianSafariRamadanUpdateManyAndReturnArgs} args - Arguments to update many JurnalHarianSafariRamadans.
     * @example
     * // Update many JurnalHarianSafariRamadans
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more JurnalHarianSafariRamadans and only return the `id`
     * const jurnalHarianSafariRamadanWithIdOnly = await prisma.jurnalHarianSafariRamadan.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends JurnalHarianSafariRamadanUpdateManyAndReturnArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one JurnalHarianSafariRamadan.
     * @param {JurnalHarianSafariRamadanUpsertArgs} args - Arguments to update or create a JurnalHarianSafariRamadan.
     * @example
     * // Update or create a JurnalHarianSafariRamadan
     * const jurnalHarianSafariRamadan = await prisma.jurnalHarianSafariRamadan.upsert({
     *   create: {
     *     // ... data to create a JurnalHarianSafariRamadan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the JurnalHarianSafariRamadan we want to update
     *   }
     * })
     */
    upsert<T extends JurnalHarianSafariRamadanUpsertArgs>(args: SelectSubset<T, JurnalHarianSafariRamadanUpsertArgs<ExtArgs>>): Prisma__JurnalHarianSafariRamadanClient<$Result.GetResult<Prisma.$JurnalHarianSafariRamadanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of JurnalHarianSafariRamadans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanCountArgs} args - Arguments to filter JurnalHarianSafariRamadans to count.
     * @example
     * // Count the number of JurnalHarianSafariRamadans
     * const count = await prisma.jurnalHarianSafariRamadan.count({
     *   where: {
     *     // ... the filter for the JurnalHarianSafariRamadans we want to count
     *   }
     * })
    **/
    count<T extends JurnalHarianSafariRamadanCountArgs>(
      args?: Subset<T, JurnalHarianSafariRamadanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], JurnalHarianSafariRamadanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a JurnalHarianSafariRamadan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends JurnalHarianSafariRamadanAggregateArgs>(args: Subset<T, JurnalHarianSafariRamadanAggregateArgs>): Prisma.PrismaPromise<GetJurnalHarianSafariRamadanAggregateType<T>>

    /**
     * Group by JurnalHarianSafariRamadan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {JurnalHarianSafariRamadanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends JurnalHarianSafariRamadanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: JurnalHarianSafariRamadanGroupByArgs['orderBy'] }
        : { orderBy?: JurnalHarianSafariRamadanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, JurnalHarianSafariRamadanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJurnalHarianSafariRamadanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the JurnalHarianSafariRamadan model
   */
  readonly fields: JurnalHarianSafariRamadanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for JurnalHarianSafariRamadan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__JurnalHarianSafariRamadanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the JurnalHarianSafariRamadan model
   */
  interface JurnalHarianSafariRamadanFieldRefs {
    readonly id: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly delegasiId: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly tanggal: FieldRef<"JurnalHarianSafariRamadan", 'DateTime'>
    readonly createdAt: FieldRef<"JurnalHarianSafariRamadan", 'DateTime'>
    readonly updatedAt: FieldRef<"JurnalHarianSafariRamadan", 'DateTime'>
    readonly kultumDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly kultumIsi: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly kultumJumlahJamaah: FieldRef<"JurnalHarianSafariRamadan", 'Int'>
    readonly kultumCatatan: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly muasyarohDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly muasyarohCatatan: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly imamSubuh: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly imamDzuhur: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly imamAshar: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly imamMaghrib: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly imamIsya: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly imamTarawihDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly mengajarTpqDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly jumlahSantriTpq: FieldRef<"JurnalHarianSafariRamadan", 'Int'>
    readonly pelajaranTpq: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly ngajiKupingDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly ngajiKupingMateri: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly kuliahSubuhDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly kulsubIsi: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly kulsubJumlahJamaah: FieldRef<"JurnalHarianSafariRamadan", 'Int'>
    readonly kulsubCatatan: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly ziarahMakamDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly ziarahCatatan: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly baktiSosialDilaksanakan: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly baktiSosialCatatan: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly kegiatanPositifLain: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly adaKendala: FieldRef<"JurnalHarianSafariRamadan", 'Boolean'>
    readonly kendalaCatatan: FieldRef<"JurnalHarianSafariRamadan", 'String'>
    readonly catatanUmum: FieldRef<"JurnalHarianSafariRamadan", 'String'>
  }
    

  // Custom InputTypes
  /**
   * JurnalHarianSafariRamadan findUnique
   */
  export type JurnalHarianSafariRamadanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * Filter, which JurnalHarianSafariRamadan to fetch.
     */
    where: JurnalHarianSafariRamadanWhereUniqueInput
  }

  /**
   * JurnalHarianSafariRamadan findUniqueOrThrow
   */
  export type JurnalHarianSafariRamadanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * Filter, which JurnalHarianSafariRamadan to fetch.
     */
    where: JurnalHarianSafariRamadanWhereUniqueInput
  }

  /**
   * JurnalHarianSafariRamadan findFirst
   */
  export type JurnalHarianSafariRamadanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * Filter, which JurnalHarianSafariRamadan to fetch.
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JurnalHarianSafariRamadans to fetch.
     */
    orderBy?: JurnalHarianSafariRamadanOrderByWithRelationInput | JurnalHarianSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JurnalHarianSafariRamadans.
     */
    cursor?: JurnalHarianSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JurnalHarianSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JurnalHarianSafariRamadans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JurnalHarianSafariRamadans.
     */
    distinct?: JurnalHarianSafariRamadanScalarFieldEnum | JurnalHarianSafariRamadanScalarFieldEnum[]
  }

  /**
   * JurnalHarianSafariRamadan findFirstOrThrow
   */
  export type JurnalHarianSafariRamadanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * Filter, which JurnalHarianSafariRamadan to fetch.
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JurnalHarianSafariRamadans to fetch.
     */
    orderBy?: JurnalHarianSafariRamadanOrderByWithRelationInput | JurnalHarianSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for JurnalHarianSafariRamadans.
     */
    cursor?: JurnalHarianSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JurnalHarianSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JurnalHarianSafariRamadans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of JurnalHarianSafariRamadans.
     */
    distinct?: JurnalHarianSafariRamadanScalarFieldEnum | JurnalHarianSafariRamadanScalarFieldEnum[]
  }

  /**
   * JurnalHarianSafariRamadan findMany
   */
  export type JurnalHarianSafariRamadanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * Filter, which JurnalHarianSafariRamadans to fetch.
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of JurnalHarianSafariRamadans to fetch.
     */
    orderBy?: JurnalHarianSafariRamadanOrderByWithRelationInput | JurnalHarianSafariRamadanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing JurnalHarianSafariRamadans.
     */
    cursor?: JurnalHarianSafariRamadanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` JurnalHarianSafariRamadans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` JurnalHarianSafariRamadans.
     */
    skip?: number
    distinct?: JurnalHarianSafariRamadanScalarFieldEnum | JurnalHarianSafariRamadanScalarFieldEnum[]
  }

  /**
   * JurnalHarianSafariRamadan create
   */
  export type JurnalHarianSafariRamadanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * The data needed to create a JurnalHarianSafariRamadan.
     */
    data: XOR<JurnalHarianSafariRamadanCreateInput, JurnalHarianSafariRamadanUncheckedCreateInput>
  }

  /**
   * JurnalHarianSafariRamadan createMany
   */
  export type JurnalHarianSafariRamadanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many JurnalHarianSafariRamadans.
     */
    data: JurnalHarianSafariRamadanCreateManyInput | JurnalHarianSafariRamadanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JurnalHarianSafariRamadan createManyAndReturn
   */
  export type JurnalHarianSafariRamadanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * The data used to create many JurnalHarianSafariRamadans.
     */
    data: JurnalHarianSafariRamadanCreateManyInput | JurnalHarianSafariRamadanCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * JurnalHarianSafariRamadan update
   */
  export type JurnalHarianSafariRamadanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * The data needed to update a JurnalHarianSafariRamadan.
     */
    data: XOR<JurnalHarianSafariRamadanUpdateInput, JurnalHarianSafariRamadanUncheckedUpdateInput>
    /**
     * Choose, which JurnalHarianSafariRamadan to update.
     */
    where: JurnalHarianSafariRamadanWhereUniqueInput
  }

  /**
   * JurnalHarianSafariRamadan updateMany
   */
  export type JurnalHarianSafariRamadanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update JurnalHarianSafariRamadans.
     */
    data: XOR<JurnalHarianSafariRamadanUpdateManyMutationInput, JurnalHarianSafariRamadanUncheckedUpdateManyInput>
    /**
     * Filter which JurnalHarianSafariRamadans to update
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * Limit how many JurnalHarianSafariRamadans to update.
     */
    limit?: number
  }

  /**
   * JurnalHarianSafariRamadan updateManyAndReturn
   */
  export type JurnalHarianSafariRamadanUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * The data used to update JurnalHarianSafariRamadans.
     */
    data: XOR<JurnalHarianSafariRamadanUpdateManyMutationInput, JurnalHarianSafariRamadanUncheckedUpdateManyInput>
    /**
     * Filter which JurnalHarianSafariRamadans to update
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * Limit how many JurnalHarianSafariRamadans to update.
     */
    limit?: number
  }

  /**
   * JurnalHarianSafariRamadan upsert
   */
  export type JurnalHarianSafariRamadanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * The filter to search for the JurnalHarianSafariRamadan to update in case it exists.
     */
    where: JurnalHarianSafariRamadanWhereUniqueInput
    /**
     * In case the JurnalHarianSafariRamadan found by the `where` argument doesn't exist, create a new JurnalHarianSafariRamadan with this data.
     */
    create: XOR<JurnalHarianSafariRamadanCreateInput, JurnalHarianSafariRamadanUncheckedCreateInput>
    /**
     * In case the JurnalHarianSafariRamadan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<JurnalHarianSafariRamadanUpdateInput, JurnalHarianSafariRamadanUncheckedUpdateInput>
  }

  /**
   * JurnalHarianSafariRamadan delete
   */
  export type JurnalHarianSafariRamadanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
    /**
     * Filter which JurnalHarianSafariRamadan to delete.
     */
    where: JurnalHarianSafariRamadanWhereUniqueInput
  }

  /**
   * JurnalHarianSafariRamadan deleteMany
   */
  export type JurnalHarianSafariRamadanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which JurnalHarianSafariRamadans to delete
     */
    where?: JurnalHarianSafariRamadanWhereInput
    /**
     * Limit how many JurnalHarianSafariRamadans to delete.
     */
    limit?: number
  }

  /**
   * JurnalHarianSafariRamadan without action
   */
  export type JurnalHarianSafariRamadanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the JurnalHarianSafariRamadan
     */
    select?: JurnalHarianSafariRamadanSelect<ExtArgs> | null
    /**
     * Omit specific fields from the JurnalHarianSafariRamadan
     */
    omit?: JurnalHarianSafariRamadanOmit<ExtArgs> | null
  }


  /**
   * Model LaporanSafariI
   */

  export type AggregateLaporanSafariI = {
    _count: LaporanSafariICountAggregateOutputType | null
    _avg: LaporanSafariIAvgAggregateOutputType | null
    _sum: LaporanSafariISumAggregateOutputType | null
    _min: LaporanSafariIMinAggregateOutputType | null
    _max: LaporanSafariIMaxAggregateOutputType | null
  }

  export type LaporanSafariIAvgAggregateOutputType = {
    jumlahDelegasiWajib: number | null
    jumlahDelegasiNonWajib: number | null
    jumlahDelegasiQodlo: number | null
  }

  export type LaporanSafariISumAggregateOutputType = {
    jumlahDelegasiWajib: number | null
    jumlahDelegasiNonWajib: number | null
    jumlahDelegasiQodlo: number | null
  }

  export type LaporanSafariIMinAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    jumlahDelegasiWajib: number | null
    jumlahDelegasiNonWajib: number | null
    jumlahDelegasiQodlo: number | null
    teknisPemberangkatan: string | null
    lokasiSafariDakwah: string | null
    titikDakwah: string | null
    titikMukim: string | null
    mckDanFasilitas: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIMaxAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    jumlahDelegasiWajib: number | null
    jumlahDelegasiNonWajib: number | null
    jumlahDelegasiQodlo: number | null
    teknisPemberangkatan: string | null
    lokasiSafariDakwah: string | null
    titikDakwah: string | null
    titikMukim: string | null
    mckDanFasilitas: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariICountAggregateOutputType = {
    id: number
    panitiaSafariDaerahId: number
    periode: number
    status: number
    jumlahDelegasiWajib: number
    jumlahDelegasiNonWajib: number
    jumlahDelegasiQodlo: number
    teknisPemberangkatan: number
    lokasiSafariDakwah: number
    titikDakwah: number
    titikMukim: number
    mckDanFasilitas: number
    catatanPenerimaan: number
    createdById: number
    unitId: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LaporanSafariIAvgAggregateInputType = {
    jumlahDelegasiWajib?: true
    jumlahDelegasiNonWajib?: true
    jumlahDelegasiQodlo?: true
  }

  export type LaporanSafariISumAggregateInputType = {
    jumlahDelegasiWajib?: true
    jumlahDelegasiNonWajib?: true
    jumlahDelegasiQodlo?: true
  }

  export type LaporanSafariIMinAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    jumlahDelegasiWajib?: true
    jumlahDelegasiNonWajib?: true
    jumlahDelegasiQodlo?: true
    teknisPemberangkatan?: true
    lokasiSafariDakwah?: true
    titikDakwah?: true
    titikMukim?: true
    mckDanFasilitas?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIMaxAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    jumlahDelegasiWajib?: true
    jumlahDelegasiNonWajib?: true
    jumlahDelegasiQodlo?: true
    teknisPemberangkatan?: true
    lokasiSafariDakwah?: true
    titikDakwah?: true
    titikMukim?: true
    mckDanFasilitas?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariICountAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    jumlahDelegasiWajib?: true
    jumlahDelegasiNonWajib?: true
    jumlahDelegasiQodlo?: true
    teknisPemberangkatan?: true
    lokasiSafariDakwah?: true
    titikDakwah?: true
    titikMukim?: true
    mckDanFasilitas?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LaporanSafariIAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariI to aggregate.
     */
    where?: LaporanSafariIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIS to fetch.
     */
    orderBy?: LaporanSafariIOrderByWithRelationInput | LaporanSafariIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LaporanSafariIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LaporanSafariIS
    **/
    _count?: true | LaporanSafariICountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LaporanSafariIAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LaporanSafariISumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LaporanSafariIMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LaporanSafariIMaxAggregateInputType
  }

  export type GetLaporanSafariIAggregateType<T extends LaporanSafariIAggregateArgs> = {
        [P in keyof T & keyof AggregateLaporanSafariI]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLaporanSafariI[P]>
      : GetScalarType<T[P], AggregateLaporanSafariI[P]>
  }




  export type LaporanSafariIGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIWhereInput
    orderBy?: LaporanSafariIOrderByWithAggregationInput | LaporanSafariIOrderByWithAggregationInput[]
    by: LaporanSafariIScalarFieldEnum[] | LaporanSafariIScalarFieldEnum
    having?: LaporanSafariIScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LaporanSafariICountAggregateInputType | true
    _avg?: LaporanSafariIAvgAggregateInputType
    _sum?: LaporanSafariISumAggregateInputType
    _min?: LaporanSafariIMinAggregateInputType
    _max?: LaporanSafariIMaxAggregateInputType
  }

  export type LaporanSafariIGroupByOutputType = {
    id: string
    panitiaSafariDaerahId: string
    periode: string
    status: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib: number
    jumlahDelegasiNonWajib: number
    jumlahDelegasiQodlo: number
    teknisPemberangkatan: string | null
    lokasiSafariDakwah: string | null
    titikDakwah: string | null
    titikMukim: string | null
    mckDanFasilitas: string | null
    catatanPenerimaan: string | null
    createdById: string
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: LaporanSafariICountAggregateOutputType | null
    _avg: LaporanSafariIAvgAggregateOutputType | null
    _sum: LaporanSafariISumAggregateOutputType | null
    _min: LaporanSafariIMinAggregateOutputType | null
    _max: LaporanSafariIMaxAggregateOutputType | null
  }

  type GetLaporanSafariIGroupByPayload<T extends LaporanSafariIGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LaporanSafariIGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LaporanSafariIGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LaporanSafariIGroupByOutputType[P]>
            : GetScalarType<T[P], LaporanSafariIGroupByOutputType[P]>
        }
      >
    >


  export type LaporanSafariISelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    jumlahDelegasiWajib?: boolean
    jumlahDelegasiNonWajib?: boolean
    jumlahDelegasiQodlo?: boolean
    teknisPemberangkatan?: boolean
    lokasiSafariDakwah?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    mckDanFasilitas?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariI"]>

  export type LaporanSafariISelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    jumlahDelegasiWajib?: boolean
    jumlahDelegasiNonWajib?: boolean
    jumlahDelegasiQodlo?: boolean
    teknisPemberangkatan?: boolean
    lokasiSafariDakwah?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    mckDanFasilitas?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariI"]>

  export type LaporanSafariISelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    jumlahDelegasiWajib?: boolean
    jumlahDelegasiNonWajib?: boolean
    jumlahDelegasiQodlo?: boolean
    teknisPemberangkatan?: boolean
    lokasiSafariDakwah?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    mckDanFasilitas?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariI"]>

  export type LaporanSafariISelectScalar = {
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    jumlahDelegasiWajib?: boolean
    jumlahDelegasiNonWajib?: boolean
    jumlahDelegasiQodlo?: boolean
    teknisPemberangkatan?: boolean
    lokasiSafariDakwah?: boolean
    titikDakwah?: boolean
    titikMukim?: boolean
    mckDanFasilitas?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LaporanSafariIOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "panitiaSafariDaerahId" | "periode" | "status" | "jumlahDelegasiWajib" | "jumlahDelegasiNonWajib" | "jumlahDelegasiQodlo" | "teknisPemberangkatan" | "lokasiSafariDakwah" | "titikDakwah" | "titikMukim" | "mckDanFasilitas" | "catatanPenerimaan" | "createdById" | "unitId" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["laporanSafariI"]>
  export type LaporanSafariIInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $LaporanSafariIPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LaporanSafariI"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      panitiaSafariDaerahId: string
      periode: string
      status: $Enums.StatusLaporanSafari
      jumlahDelegasiWajib: number
      jumlahDelegasiNonWajib: number
      jumlahDelegasiQodlo: number
      teknisPemberangkatan: string | null
      lokasiSafariDakwah: string | null
      titikDakwah: string | null
      titikMukim: string | null
      mckDanFasilitas: string | null
      catatanPenerimaan: string | null
      createdById: string
      unitId: string | null
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["laporanSafariI"]>
    composites: {}
  }

  type LaporanSafariIGetPayload<S extends boolean | null | undefined | LaporanSafariIDefaultArgs> = $Result.GetResult<Prisma.$LaporanSafariIPayload, S>

  type LaporanSafariICountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LaporanSafariIFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LaporanSafariICountAggregateInputType | true
    }

  export interface LaporanSafariIDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LaporanSafariI'], meta: { name: 'LaporanSafariI' } }
    /**
     * Find zero or one LaporanSafariI that matches the filter.
     * @param {LaporanSafariIFindUniqueArgs} args - Arguments to find a LaporanSafariI
     * @example
     * // Get one LaporanSafariI
     * const laporanSafariI = await prisma.laporanSafariI.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LaporanSafariIFindUniqueArgs>(args: SelectSubset<T, LaporanSafariIFindUniqueArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LaporanSafariI that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LaporanSafariIFindUniqueOrThrowArgs} args - Arguments to find a LaporanSafariI
     * @example
     * // Get one LaporanSafariI
     * const laporanSafariI = await prisma.laporanSafariI.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LaporanSafariIFindUniqueOrThrowArgs>(args: SelectSubset<T, LaporanSafariIFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariI that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIFindFirstArgs} args - Arguments to find a LaporanSafariI
     * @example
     * // Get one LaporanSafariI
     * const laporanSafariI = await prisma.laporanSafariI.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LaporanSafariIFindFirstArgs>(args?: SelectSubset<T, LaporanSafariIFindFirstArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariI that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIFindFirstOrThrowArgs} args - Arguments to find a LaporanSafariI
     * @example
     * // Get one LaporanSafariI
     * const laporanSafariI = await prisma.laporanSafariI.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LaporanSafariIFindFirstOrThrowArgs>(args?: SelectSubset<T, LaporanSafariIFindFirstOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LaporanSafariIS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LaporanSafariIS
     * const laporanSafariIS = await prisma.laporanSafariI.findMany()
     * 
     * // Get first 10 LaporanSafariIS
     * const laporanSafariIS = await prisma.laporanSafariI.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const laporanSafariIWithIdOnly = await prisma.laporanSafariI.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LaporanSafariIFindManyArgs>(args?: SelectSubset<T, LaporanSafariIFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LaporanSafariI.
     * @param {LaporanSafariICreateArgs} args - Arguments to create a LaporanSafariI.
     * @example
     * // Create one LaporanSafariI
     * const LaporanSafariI = await prisma.laporanSafariI.create({
     *   data: {
     *     // ... data to create a LaporanSafariI
     *   }
     * })
     * 
     */
    create<T extends LaporanSafariICreateArgs>(args: SelectSubset<T, LaporanSafariICreateArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LaporanSafariIS.
     * @param {LaporanSafariICreateManyArgs} args - Arguments to create many LaporanSafariIS.
     * @example
     * // Create many LaporanSafariIS
     * const laporanSafariI = await prisma.laporanSafariI.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LaporanSafariICreateManyArgs>(args?: SelectSubset<T, LaporanSafariICreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LaporanSafariIS and returns the data saved in the database.
     * @param {LaporanSafariICreateManyAndReturnArgs} args - Arguments to create many LaporanSafariIS.
     * @example
     * // Create many LaporanSafariIS
     * const laporanSafariI = await prisma.laporanSafariI.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LaporanSafariIS and only return the `id`
     * const laporanSafariIWithIdOnly = await prisma.laporanSafariI.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LaporanSafariICreateManyAndReturnArgs>(args?: SelectSubset<T, LaporanSafariICreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LaporanSafariI.
     * @param {LaporanSafariIDeleteArgs} args - Arguments to delete one LaporanSafariI.
     * @example
     * // Delete one LaporanSafariI
     * const LaporanSafariI = await prisma.laporanSafariI.delete({
     *   where: {
     *     // ... filter to delete one LaporanSafariI
     *   }
     * })
     * 
     */
    delete<T extends LaporanSafariIDeleteArgs>(args: SelectSubset<T, LaporanSafariIDeleteArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LaporanSafariI.
     * @param {LaporanSafariIUpdateArgs} args - Arguments to update one LaporanSafariI.
     * @example
     * // Update one LaporanSafariI
     * const laporanSafariI = await prisma.laporanSafariI.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LaporanSafariIUpdateArgs>(args: SelectSubset<T, LaporanSafariIUpdateArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LaporanSafariIS.
     * @param {LaporanSafariIDeleteManyArgs} args - Arguments to filter LaporanSafariIS to delete.
     * @example
     * // Delete a few LaporanSafariIS
     * const { count } = await prisma.laporanSafariI.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LaporanSafariIDeleteManyArgs>(args?: SelectSubset<T, LaporanSafariIDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LaporanSafariIS
     * const laporanSafariI = await prisma.laporanSafariI.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LaporanSafariIUpdateManyArgs>(args: SelectSubset<T, LaporanSafariIUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIS and returns the data updated in the database.
     * @param {LaporanSafariIUpdateManyAndReturnArgs} args - Arguments to update many LaporanSafariIS.
     * @example
     * // Update many LaporanSafariIS
     * const laporanSafariI = await prisma.laporanSafariI.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LaporanSafariIS and only return the `id`
     * const laporanSafariIWithIdOnly = await prisma.laporanSafariI.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LaporanSafariIUpdateManyAndReturnArgs>(args: SelectSubset<T, LaporanSafariIUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LaporanSafariI.
     * @param {LaporanSafariIUpsertArgs} args - Arguments to update or create a LaporanSafariI.
     * @example
     * // Update or create a LaporanSafariI
     * const laporanSafariI = await prisma.laporanSafariI.upsert({
     *   create: {
     *     // ... data to create a LaporanSafariI
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LaporanSafariI we want to update
     *   }
     * })
     */
    upsert<T extends LaporanSafariIUpsertArgs>(args: SelectSubset<T, LaporanSafariIUpsertArgs<ExtArgs>>): Prisma__LaporanSafariIClient<$Result.GetResult<Prisma.$LaporanSafariIPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LaporanSafariIS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariICountArgs} args - Arguments to filter LaporanSafariIS to count.
     * @example
     * // Count the number of LaporanSafariIS
     * const count = await prisma.laporanSafariI.count({
     *   where: {
     *     // ... the filter for the LaporanSafariIS we want to count
     *   }
     * })
    **/
    count<T extends LaporanSafariICountArgs>(
      args?: Subset<T, LaporanSafariICountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LaporanSafariICountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LaporanSafariI.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LaporanSafariIAggregateArgs>(args: Subset<T, LaporanSafariIAggregateArgs>): Prisma.PrismaPromise<GetLaporanSafariIAggregateType<T>>

    /**
     * Group by LaporanSafariI.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LaporanSafariIGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LaporanSafariIGroupByArgs['orderBy'] }
        : { orderBy?: LaporanSafariIGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LaporanSafariIGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLaporanSafariIGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LaporanSafariI model
   */
  readonly fields: LaporanSafariIFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LaporanSafariI.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LaporanSafariIClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LaporanSafariI model
   */
  interface LaporanSafariIFieldRefs {
    readonly id: FieldRef<"LaporanSafariI", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"LaporanSafariI", 'String'>
    readonly periode: FieldRef<"LaporanSafariI", 'String'>
    readonly status: FieldRef<"LaporanSafariI", 'StatusLaporanSafari'>
    readonly jumlahDelegasiWajib: FieldRef<"LaporanSafariI", 'Int'>
    readonly jumlahDelegasiNonWajib: FieldRef<"LaporanSafariI", 'Int'>
    readonly jumlahDelegasiQodlo: FieldRef<"LaporanSafariI", 'Int'>
    readonly teknisPemberangkatan: FieldRef<"LaporanSafariI", 'String'>
    readonly lokasiSafariDakwah: FieldRef<"LaporanSafariI", 'String'>
    readonly titikDakwah: FieldRef<"LaporanSafariI", 'String'>
    readonly titikMukim: FieldRef<"LaporanSafariI", 'String'>
    readonly mckDanFasilitas: FieldRef<"LaporanSafariI", 'String'>
    readonly catatanPenerimaan: FieldRef<"LaporanSafariI", 'String'>
    readonly createdById: FieldRef<"LaporanSafariI", 'String'>
    readonly unitId: FieldRef<"LaporanSafariI", 'String'>
    readonly deletedAt: FieldRef<"LaporanSafariI", 'DateTime'>
    readonly createdAt: FieldRef<"LaporanSafariI", 'DateTime'>
    readonly updatedAt: FieldRef<"LaporanSafariI", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LaporanSafariI findUnique
   */
  export type LaporanSafariIFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariI to fetch.
     */
    where: LaporanSafariIWhereUniqueInput
  }

  /**
   * LaporanSafariI findUniqueOrThrow
   */
  export type LaporanSafariIFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariI to fetch.
     */
    where: LaporanSafariIWhereUniqueInput
  }

  /**
   * LaporanSafariI findFirst
   */
  export type LaporanSafariIFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariI to fetch.
     */
    where?: LaporanSafariIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIS to fetch.
     */
    orderBy?: LaporanSafariIOrderByWithRelationInput | LaporanSafariIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIS.
     */
    cursor?: LaporanSafariIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIS.
     */
    distinct?: LaporanSafariIScalarFieldEnum | LaporanSafariIScalarFieldEnum[]
  }

  /**
   * LaporanSafariI findFirstOrThrow
   */
  export type LaporanSafariIFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariI to fetch.
     */
    where?: LaporanSafariIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIS to fetch.
     */
    orderBy?: LaporanSafariIOrderByWithRelationInput | LaporanSafariIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIS.
     */
    cursor?: LaporanSafariIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIS.
     */
    distinct?: LaporanSafariIScalarFieldEnum | LaporanSafariIScalarFieldEnum[]
  }

  /**
   * LaporanSafariI findMany
   */
  export type LaporanSafariIFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIS to fetch.
     */
    where?: LaporanSafariIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIS to fetch.
     */
    orderBy?: LaporanSafariIOrderByWithRelationInput | LaporanSafariIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LaporanSafariIS.
     */
    cursor?: LaporanSafariIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIS.
     */
    skip?: number
    distinct?: LaporanSafariIScalarFieldEnum | LaporanSafariIScalarFieldEnum[]
  }

  /**
   * LaporanSafariI create
   */
  export type LaporanSafariICreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * The data needed to create a LaporanSafariI.
     */
    data: XOR<LaporanSafariICreateInput, LaporanSafariIUncheckedCreateInput>
  }

  /**
   * LaporanSafariI createMany
   */
  export type LaporanSafariICreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LaporanSafariIS.
     */
    data: LaporanSafariICreateManyInput | LaporanSafariICreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LaporanSafariI createManyAndReturn
   */
  export type LaporanSafariICreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * The data used to create many LaporanSafariIS.
     */
    data: LaporanSafariICreateManyInput | LaporanSafariICreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariI update
   */
  export type LaporanSafariIUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * The data needed to update a LaporanSafariI.
     */
    data: XOR<LaporanSafariIUpdateInput, LaporanSafariIUncheckedUpdateInput>
    /**
     * Choose, which LaporanSafariI to update.
     */
    where: LaporanSafariIWhereUniqueInput
  }

  /**
   * LaporanSafariI updateMany
   */
  export type LaporanSafariIUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LaporanSafariIS.
     */
    data: XOR<LaporanSafariIUpdateManyMutationInput, LaporanSafariIUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIS to update
     */
    where?: LaporanSafariIWhereInput
    /**
     * Limit how many LaporanSafariIS to update.
     */
    limit?: number
  }

  /**
   * LaporanSafariI updateManyAndReturn
   */
  export type LaporanSafariIUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * The data used to update LaporanSafariIS.
     */
    data: XOR<LaporanSafariIUpdateManyMutationInput, LaporanSafariIUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIS to update
     */
    where?: LaporanSafariIWhereInput
    /**
     * Limit how many LaporanSafariIS to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariI upsert
   */
  export type LaporanSafariIUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * The filter to search for the LaporanSafariI to update in case it exists.
     */
    where: LaporanSafariIWhereUniqueInput
    /**
     * In case the LaporanSafariI found by the `where` argument doesn't exist, create a new LaporanSafariI with this data.
     */
    create: XOR<LaporanSafariICreateInput, LaporanSafariIUncheckedCreateInput>
    /**
     * In case the LaporanSafariI was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LaporanSafariIUpdateInput, LaporanSafariIUncheckedUpdateInput>
  }

  /**
   * LaporanSafariI delete
   */
  export type LaporanSafariIDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
    /**
     * Filter which LaporanSafariI to delete.
     */
    where: LaporanSafariIWhereUniqueInput
  }

  /**
   * LaporanSafariI deleteMany
   */
  export type LaporanSafariIDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariIS to delete
     */
    where?: LaporanSafariIWhereInput
    /**
     * Limit how many LaporanSafariIS to delete.
     */
    limit?: number
  }

  /**
   * LaporanSafariI without action
   */
  export type LaporanSafariIDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariI
     */
    select?: LaporanSafariISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariI
     */
    omit?: LaporanSafariIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIInclude<ExtArgs> | null
  }


  /**
   * Model LaporanSafariII
   */

  export type AggregateLaporanSafariII = {
    _count: LaporanSafariIICountAggregateOutputType | null
    _min: LaporanSafariIIMinAggregateOutputType | null
    _max: LaporanSafariIIMaxAggregateOutputType | null
  }

  export type LaporanSafariIIMinAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    cekKegiatanDelegasi: string | null
    konsumsi: string | null
    kondisiEkonomiMasyarakat: string | null
    sikapPerhatianPcPwHimasal: string | null
    cekDataDelegasiDanMediator: string | null
    sowanTokohMasyarakat: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIIMaxAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    cekKegiatanDelegasi: string | null
    konsumsi: string | null
    kondisiEkonomiMasyarakat: string | null
    sikapPerhatianPcPwHimasal: string | null
    cekDataDelegasiDanMediator: string | null
    sowanTokohMasyarakat: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIICountAggregateOutputType = {
    id: number
    panitiaSafariDaerahId: number
    periode: number
    status: number
    cekKegiatanDelegasi: number
    konsumsi: number
    kondisiEkonomiMasyarakat: number
    sikapPerhatianPcPwHimasal: number
    cekDataDelegasiDanMediator: number
    sowanTokohMasyarakat: number
    catatanPenerimaan: number
    createdById: number
    unitId: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LaporanSafariIIMinAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    cekKegiatanDelegasi?: true
    konsumsi?: true
    kondisiEkonomiMasyarakat?: true
    sikapPerhatianPcPwHimasal?: true
    cekDataDelegasiDanMediator?: true
    sowanTokohMasyarakat?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIIMaxAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    cekKegiatanDelegasi?: true
    konsumsi?: true
    kondisiEkonomiMasyarakat?: true
    sikapPerhatianPcPwHimasal?: true
    cekDataDelegasiDanMediator?: true
    sowanTokohMasyarakat?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIICountAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    cekKegiatanDelegasi?: true
    konsumsi?: true
    kondisiEkonomiMasyarakat?: true
    sikapPerhatianPcPwHimasal?: true
    cekDataDelegasiDanMediator?: true
    sowanTokohMasyarakat?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LaporanSafariIIAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariII to aggregate.
     */
    where?: LaporanSafariIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIS to fetch.
     */
    orderBy?: LaporanSafariIIOrderByWithRelationInput | LaporanSafariIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LaporanSafariIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LaporanSafariIIS
    **/
    _count?: true | LaporanSafariIICountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LaporanSafariIIMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LaporanSafariIIMaxAggregateInputType
  }

  export type GetLaporanSafariIIAggregateType<T extends LaporanSafariIIAggregateArgs> = {
        [P in keyof T & keyof AggregateLaporanSafariII]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLaporanSafariII[P]>
      : GetScalarType<T[P], AggregateLaporanSafariII[P]>
  }




  export type LaporanSafariIIGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIIWhereInput
    orderBy?: LaporanSafariIIOrderByWithAggregationInput | LaporanSafariIIOrderByWithAggregationInput[]
    by: LaporanSafariIIScalarFieldEnum[] | LaporanSafariIIScalarFieldEnum
    having?: LaporanSafariIIScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LaporanSafariIICountAggregateInputType | true
    _min?: LaporanSafariIIMinAggregateInputType
    _max?: LaporanSafariIIMaxAggregateInputType
  }

  export type LaporanSafariIIGroupByOutputType = {
    id: string
    panitiaSafariDaerahId: string
    periode: string
    status: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi: string | null
    konsumsi: string | null
    kondisiEkonomiMasyarakat: string | null
    sikapPerhatianPcPwHimasal: string | null
    cekDataDelegasiDanMediator: string | null
    sowanTokohMasyarakat: string | null
    catatanPenerimaan: string | null
    createdById: string
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: LaporanSafariIICountAggregateOutputType | null
    _min: LaporanSafariIIMinAggregateOutputType | null
    _max: LaporanSafariIIMaxAggregateOutputType | null
  }

  type GetLaporanSafariIIGroupByPayload<T extends LaporanSafariIIGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LaporanSafariIIGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LaporanSafariIIGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LaporanSafariIIGroupByOutputType[P]>
            : GetScalarType<T[P], LaporanSafariIIGroupByOutputType[P]>
        }
      >
    >


  export type LaporanSafariIISelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    cekKegiatanDelegasi?: boolean
    konsumsi?: boolean
    kondisiEkonomiMasyarakat?: boolean
    sikapPerhatianPcPwHimasal?: boolean
    cekDataDelegasiDanMediator?: boolean
    sowanTokohMasyarakat?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariII"]>

  export type LaporanSafariIISelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    cekKegiatanDelegasi?: boolean
    konsumsi?: boolean
    kondisiEkonomiMasyarakat?: boolean
    sikapPerhatianPcPwHimasal?: boolean
    cekDataDelegasiDanMediator?: boolean
    sowanTokohMasyarakat?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariII"]>

  export type LaporanSafariIISelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    cekKegiatanDelegasi?: boolean
    konsumsi?: boolean
    kondisiEkonomiMasyarakat?: boolean
    sikapPerhatianPcPwHimasal?: boolean
    cekDataDelegasiDanMediator?: boolean
    sowanTokohMasyarakat?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariII"]>

  export type LaporanSafariIISelectScalar = {
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    cekKegiatanDelegasi?: boolean
    konsumsi?: boolean
    kondisiEkonomiMasyarakat?: boolean
    sikapPerhatianPcPwHimasal?: boolean
    cekDataDelegasiDanMediator?: boolean
    sowanTokohMasyarakat?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LaporanSafariIIOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "panitiaSafariDaerahId" | "periode" | "status" | "cekKegiatanDelegasi" | "konsumsi" | "kondisiEkonomiMasyarakat" | "sikapPerhatianPcPwHimasal" | "cekDataDelegasiDanMediator" | "sowanTokohMasyarakat" | "catatanPenerimaan" | "createdById" | "unitId" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["laporanSafariII"]>
  export type LaporanSafariIIInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIIIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIIIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $LaporanSafariIIPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LaporanSafariII"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      panitiaSafariDaerahId: string
      periode: string
      status: $Enums.StatusLaporanSafari
      cekKegiatanDelegasi: string | null
      konsumsi: string | null
      kondisiEkonomiMasyarakat: string | null
      sikapPerhatianPcPwHimasal: string | null
      cekDataDelegasiDanMediator: string | null
      sowanTokohMasyarakat: string | null
      catatanPenerimaan: string | null
      createdById: string
      unitId: string | null
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["laporanSafariII"]>
    composites: {}
  }

  type LaporanSafariIIGetPayload<S extends boolean | null | undefined | LaporanSafariIIDefaultArgs> = $Result.GetResult<Prisma.$LaporanSafariIIPayload, S>

  type LaporanSafariIICountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LaporanSafariIIFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LaporanSafariIICountAggregateInputType | true
    }

  export interface LaporanSafariIIDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LaporanSafariII'], meta: { name: 'LaporanSafariII' } }
    /**
     * Find zero or one LaporanSafariII that matches the filter.
     * @param {LaporanSafariIIFindUniqueArgs} args - Arguments to find a LaporanSafariII
     * @example
     * // Get one LaporanSafariII
     * const laporanSafariII = await prisma.laporanSafariII.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LaporanSafariIIFindUniqueArgs>(args: SelectSubset<T, LaporanSafariIIFindUniqueArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LaporanSafariII that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LaporanSafariIIFindUniqueOrThrowArgs} args - Arguments to find a LaporanSafariII
     * @example
     * // Get one LaporanSafariII
     * const laporanSafariII = await prisma.laporanSafariII.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LaporanSafariIIFindUniqueOrThrowArgs>(args: SelectSubset<T, LaporanSafariIIFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariII that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIFindFirstArgs} args - Arguments to find a LaporanSafariII
     * @example
     * // Get one LaporanSafariII
     * const laporanSafariII = await prisma.laporanSafariII.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LaporanSafariIIFindFirstArgs>(args?: SelectSubset<T, LaporanSafariIIFindFirstArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariII that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIFindFirstOrThrowArgs} args - Arguments to find a LaporanSafariII
     * @example
     * // Get one LaporanSafariII
     * const laporanSafariII = await prisma.laporanSafariII.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LaporanSafariIIFindFirstOrThrowArgs>(args?: SelectSubset<T, LaporanSafariIIFindFirstOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LaporanSafariIIS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LaporanSafariIIS
     * const laporanSafariIIS = await prisma.laporanSafariII.findMany()
     * 
     * // Get first 10 LaporanSafariIIS
     * const laporanSafariIIS = await prisma.laporanSafariII.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const laporanSafariIIWithIdOnly = await prisma.laporanSafariII.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LaporanSafariIIFindManyArgs>(args?: SelectSubset<T, LaporanSafariIIFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LaporanSafariII.
     * @param {LaporanSafariIICreateArgs} args - Arguments to create a LaporanSafariII.
     * @example
     * // Create one LaporanSafariII
     * const LaporanSafariII = await prisma.laporanSafariII.create({
     *   data: {
     *     // ... data to create a LaporanSafariII
     *   }
     * })
     * 
     */
    create<T extends LaporanSafariIICreateArgs>(args: SelectSubset<T, LaporanSafariIICreateArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LaporanSafariIIS.
     * @param {LaporanSafariIICreateManyArgs} args - Arguments to create many LaporanSafariIIS.
     * @example
     * // Create many LaporanSafariIIS
     * const laporanSafariII = await prisma.laporanSafariII.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LaporanSafariIICreateManyArgs>(args?: SelectSubset<T, LaporanSafariIICreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LaporanSafariIIS and returns the data saved in the database.
     * @param {LaporanSafariIICreateManyAndReturnArgs} args - Arguments to create many LaporanSafariIIS.
     * @example
     * // Create many LaporanSafariIIS
     * const laporanSafariII = await prisma.laporanSafariII.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LaporanSafariIIS and only return the `id`
     * const laporanSafariIIWithIdOnly = await prisma.laporanSafariII.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LaporanSafariIICreateManyAndReturnArgs>(args?: SelectSubset<T, LaporanSafariIICreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LaporanSafariII.
     * @param {LaporanSafariIIDeleteArgs} args - Arguments to delete one LaporanSafariII.
     * @example
     * // Delete one LaporanSafariII
     * const LaporanSafariII = await prisma.laporanSafariII.delete({
     *   where: {
     *     // ... filter to delete one LaporanSafariII
     *   }
     * })
     * 
     */
    delete<T extends LaporanSafariIIDeleteArgs>(args: SelectSubset<T, LaporanSafariIIDeleteArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LaporanSafariII.
     * @param {LaporanSafariIIUpdateArgs} args - Arguments to update one LaporanSafariII.
     * @example
     * // Update one LaporanSafariII
     * const laporanSafariII = await prisma.laporanSafariII.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LaporanSafariIIUpdateArgs>(args: SelectSubset<T, LaporanSafariIIUpdateArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LaporanSafariIIS.
     * @param {LaporanSafariIIDeleteManyArgs} args - Arguments to filter LaporanSafariIIS to delete.
     * @example
     * // Delete a few LaporanSafariIIS
     * const { count } = await prisma.laporanSafariII.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LaporanSafariIIDeleteManyArgs>(args?: SelectSubset<T, LaporanSafariIIDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIIS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LaporanSafariIIS
     * const laporanSafariII = await prisma.laporanSafariII.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LaporanSafariIIUpdateManyArgs>(args: SelectSubset<T, LaporanSafariIIUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIIS and returns the data updated in the database.
     * @param {LaporanSafariIIUpdateManyAndReturnArgs} args - Arguments to update many LaporanSafariIIS.
     * @example
     * // Update many LaporanSafariIIS
     * const laporanSafariII = await prisma.laporanSafariII.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LaporanSafariIIS and only return the `id`
     * const laporanSafariIIWithIdOnly = await prisma.laporanSafariII.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LaporanSafariIIUpdateManyAndReturnArgs>(args: SelectSubset<T, LaporanSafariIIUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LaporanSafariII.
     * @param {LaporanSafariIIUpsertArgs} args - Arguments to update or create a LaporanSafariII.
     * @example
     * // Update or create a LaporanSafariII
     * const laporanSafariII = await prisma.laporanSafariII.upsert({
     *   create: {
     *     // ... data to create a LaporanSafariII
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LaporanSafariII we want to update
     *   }
     * })
     */
    upsert<T extends LaporanSafariIIUpsertArgs>(args: SelectSubset<T, LaporanSafariIIUpsertArgs<ExtArgs>>): Prisma__LaporanSafariIIClient<$Result.GetResult<Prisma.$LaporanSafariIIPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LaporanSafariIIS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIICountArgs} args - Arguments to filter LaporanSafariIIS to count.
     * @example
     * // Count the number of LaporanSafariIIS
     * const count = await prisma.laporanSafariII.count({
     *   where: {
     *     // ... the filter for the LaporanSafariIIS we want to count
     *   }
     * })
    **/
    count<T extends LaporanSafariIICountArgs>(
      args?: Subset<T, LaporanSafariIICountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LaporanSafariIICountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LaporanSafariII.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LaporanSafariIIAggregateArgs>(args: Subset<T, LaporanSafariIIAggregateArgs>): Prisma.PrismaPromise<GetLaporanSafariIIAggregateType<T>>

    /**
     * Group by LaporanSafariII.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LaporanSafariIIGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LaporanSafariIIGroupByArgs['orderBy'] }
        : { orderBy?: LaporanSafariIIGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LaporanSafariIIGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLaporanSafariIIGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LaporanSafariII model
   */
  readonly fields: LaporanSafariIIFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LaporanSafariII.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LaporanSafariIIClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LaporanSafariII model
   */
  interface LaporanSafariIIFieldRefs {
    readonly id: FieldRef<"LaporanSafariII", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"LaporanSafariII", 'String'>
    readonly periode: FieldRef<"LaporanSafariII", 'String'>
    readonly status: FieldRef<"LaporanSafariII", 'StatusLaporanSafari'>
    readonly cekKegiatanDelegasi: FieldRef<"LaporanSafariII", 'String'>
    readonly konsumsi: FieldRef<"LaporanSafariII", 'String'>
    readonly kondisiEkonomiMasyarakat: FieldRef<"LaporanSafariII", 'String'>
    readonly sikapPerhatianPcPwHimasal: FieldRef<"LaporanSafariII", 'String'>
    readonly cekDataDelegasiDanMediator: FieldRef<"LaporanSafariII", 'String'>
    readonly sowanTokohMasyarakat: FieldRef<"LaporanSafariII", 'String'>
    readonly catatanPenerimaan: FieldRef<"LaporanSafariII", 'String'>
    readonly createdById: FieldRef<"LaporanSafariII", 'String'>
    readonly unitId: FieldRef<"LaporanSafariII", 'String'>
    readonly deletedAt: FieldRef<"LaporanSafariII", 'DateTime'>
    readonly createdAt: FieldRef<"LaporanSafariII", 'DateTime'>
    readonly updatedAt: FieldRef<"LaporanSafariII", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LaporanSafariII findUnique
   */
  export type LaporanSafariIIFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariII to fetch.
     */
    where: LaporanSafariIIWhereUniqueInput
  }

  /**
   * LaporanSafariII findUniqueOrThrow
   */
  export type LaporanSafariIIFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariII to fetch.
     */
    where: LaporanSafariIIWhereUniqueInput
  }

  /**
   * LaporanSafariII findFirst
   */
  export type LaporanSafariIIFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariII to fetch.
     */
    where?: LaporanSafariIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIS to fetch.
     */
    orderBy?: LaporanSafariIIOrderByWithRelationInput | LaporanSafariIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIIS.
     */
    cursor?: LaporanSafariIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIIS.
     */
    distinct?: LaporanSafariIIScalarFieldEnum | LaporanSafariIIScalarFieldEnum[]
  }

  /**
   * LaporanSafariII findFirstOrThrow
   */
  export type LaporanSafariIIFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariII to fetch.
     */
    where?: LaporanSafariIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIS to fetch.
     */
    orderBy?: LaporanSafariIIOrderByWithRelationInput | LaporanSafariIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIIS.
     */
    cursor?: LaporanSafariIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIIS.
     */
    distinct?: LaporanSafariIIScalarFieldEnum | LaporanSafariIIScalarFieldEnum[]
  }

  /**
   * LaporanSafariII findMany
   */
  export type LaporanSafariIIFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIIS to fetch.
     */
    where?: LaporanSafariIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIS to fetch.
     */
    orderBy?: LaporanSafariIIOrderByWithRelationInput | LaporanSafariIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LaporanSafariIIS.
     */
    cursor?: LaporanSafariIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIS.
     */
    skip?: number
    distinct?: LaporanSafariIIScalarFieldEnum | LaporanSafariIIScalarFieldEnum[]
  }

  /**
   * LaporanSafariII create
   */
  export type LaporanSafariIICreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * The data needed to create a LaporanSafariII.
     */
    data: XOR<LaporanSafariIICreateInput, LaporanSafariIIUncheckedCreateInput>
  }

  /**
   * LaporanSafariII createMany
   */
  export type LaporanSafariIICreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LaporanSafariIIS.
     */
    data: LaporanSafariIICreateManyInput | LaporanSafariIICreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LaporanSafariII createManyAndReturn
   */
  export type LaporanSafariIICreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * The data used to create many LaporanSafariIIS.
     */
    data: LaporanSafariIICreateManyInput | LaporanSafariIICreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariII update
   */
  export type LaporanSafariIIUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * The data needed to update a LaporanSafariII.
     */
    data: XOR<LaporanSafariIIUpdateInput, LaporanSafariIIUncheckedUpdateInput>
    /**
     * Choose, which LaporanSafariII to update.
     */
    where: LaporanSafariIIWhereUniqueInput
  }

  /**
   * LaporanSafariII updateMany
   */
  export type LaporanSafariIIUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LaporanSafariIIS.
     */
    data: XOR<LaporanSafariIIUpdateManyMutationInput, LaporanSafariIIUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIIS to update
     */
    where?: LaporanSafariIIWhereInput
    /**
     * Limit how many LaporanSafariIIS to update.
     */
    limit?: number
  }

  /**
   * LaporanSafariII updateManyAndReturn
   */
  export type LaporanSafariIIUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * The data used to update LaporanSafariIIS.
     */
    data: XOR<LaporanSafariIIUpdateManyMutationInput, LaporanSafariIIUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIIS to update
     */
    where?: LaporanSafariIIWhereInput
    /**
     * Limit how many LaporanSafariIIS to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariII upsert
   */
  export type LaporanSafariIIUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * The filter to search for the LaporanSafariII to update in case it exists.
     */
    where: LaporanSafariIIWhereUniqueInput
    /**
     * In case the LaporanSafariII found by the `where` argument doesn't exist, create a new LaporanSafariII with this data.
     */
    create: XOR<LaporanSafariIICreateInput, LaporanSafariIIUncheckedCreateInput>
    /**
     * In case the LaporanSafariII was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LaporanSafariIIUpdateInput, LaporanSafariIIUncheckedUpdateInput>
  }

  /**
   * LaporanSafariII delete
   */
  export type LaporanSafariIIDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
    /**
     * Filter which LaporanSafariII to delete.
     */
    where: LaporanSafariIIWhereUniqueInput
  }

  /**
   * LaporanSafariII deleteMany
   */
  export type LaporanSafariIIDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariIIS to delete
     */
    where?: LaporanSafariIIWhereInput
    /**
     * Limit how many LaporanSafariIIS to delete.
     */
    limit?: number
  }

  /**
   * LaporanSafariII without action
   */
  export type LaporanSafariIIDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariII
     */
    select?: LaporanSafariIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariII
     */
    omit?: LaporanSafariIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIInclude<ExtArgs> | null
  }


  /**
   * Model LaporanSafariIII
   */

  export type AggregateLaporanSafariIII = {
    _count: LaporanSafariIIICountAggregateOutputType | null
    _min: LaporanSafariIIIMinAggregateOutputType | null
    _max: LaporanSafariIIIMaxAggregateOutputType | null
  }

  export type LaporanSafariIIIMinAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    tingkatKeagamaanMasyarakat: string | null
    teknisPemantauanPcPwBsr: string | null
    partisipasiMasyarakat: string | null
    perkembanganKegiatanDelegasi: string | null
    muasyarahDanAnjangsana: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIIIMaxAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    tingkatKeagamaanMasyarakat: string | null
    teknisPemantauanPcPwBsr: string | null
    partisipasiMasyarakat: string | null
    perkembanganKegiatanDelegasi: string | null
    muasyarahDanAnjangsana: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIIICountAggregateOutputType = {
    id: number
    panitiaSafariDaerahId: number
    periode: number
    status: number
    tingkatKeagamaanMasyarakat: number
    teknisPemantauanPcPwBsr: number
    partisipasiMasyarakat: number
    perkembanganKegiatanDelegasi: number
    muasyarahDanAnjangsana: number
    catatanPenerimaan: number
    createdById: number
    unitId: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LaporanSafariIIIMinAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    tingkatKeagamaanMasyarakat?: true
    teknisPemantauanPcPwBsr?: true
    partisipasiMasyarakat?: true
    perkembanganKegiatanDelegasi?: true
    muasyarahDanAnjangsana?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIIIMaxAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    tingkatKeagamaanMasyarakat?: true
    teknisPemantauanPcPwBsr?: true
    partisipasiMasyarakat?: true
    perkembanganKegiatanDelegasi?: true
    muasyarahDanAnjangsana?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIIICountAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    tingkatKeagamaanMasyarakat?: true
    teknisPemantauanPcPwBsr?: true
    partisipasiMasyarakat?: true
    perkembanganKegiatanDelegasi?: true
    muasyarahDanAnjangsana?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LaporanSafariIIIAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariIII to aggregate.
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIIS to fetch.
     */
    orderBy?: LaporanSafariIIIOrderByWithRelationInput | LaporanSafariIIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LaporanSafariIIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LaporanSafariIIIS
    **/
    _count?: true | LaporanSafariIIICountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LaporanSafariIIIMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LaporanSafariIIIMaxAggregateInputType
  }

  export type GetLaporanSafariIIIAggregateType<T extends LaporanSafariIIIAggregateArgs> = {
        [P in keyof T & keyof AggregateLaporanSafariIII]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLaporanSafariIII[P]>
      : GetScalarType<T[P], AggregateLaporanSafariIII[P]>
  }




  export type LaporanSafariIIIGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIIIWhereInput
    orderBy?: LaporanSafariIIIOrderByWithAggregationInput | LaporanSafariIIIOrderByWithAggregationInput[]
    by: LaporanSafariIIIScalarFieldEnum[] | LaporanSafariIIIScalarFieldEnum
    having?: LaporanSafariIIIScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LaporanSafariIIICountAggregateInputType | true
    _min?: LaporanSafariIIIMinAggregateInputType
    _max?: LaporanSafariIIIMaxAggregateInputType
  }

  export type LaporanSafariIIIGroupByOutputType = {
    id: string
    panitiaSafariDaerahId: string
    periode: string
    status: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat: string | null
    teknisPemantauanPcPwBsr: string | null
    partisipasiMasyarakat: string | null
    perkembanganKegiatanDelegasi: string | null
    muasyarahDanAnjangsana: string | null
    catatanPenerimaan: string | null
    createdById: string
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: LaporanSafariIIICountAggregateOutputType | null
    _min: LaporanSafariIIIMinAggregateOutputType | null
    _max: LaporanSafariIIIMaxAggregateOutputType | null
  }

  type GetLaporanSafariIIIGroupByPayload<T extends LaporanSafariIIIGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LaporanSafariIIIGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LaporanSafariIIIGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LaporanSafariIIIGroupByOutputType[P]>
            : GetScalarType<T[P], LaporanSafariIIIGroupByOutputType[P]>
        }
      >
    >


  export type LaporanSafariIIISelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    tingkatKeagamaanMasyarakat?: boolean
    teknisPemantauanPcPwBsr?: boolean
    partisipasiMasyarakat?: boolean
    perkembanganKegiatanDelegasi?: boolean
    muasyarahDanAnjangsana?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariIII"]>

  export type LaporanSafariIIISelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    tingkatKeagamaanMasyarakat?: boolean
    teknisPemantauanPcPwBsr?: boolean
    partisipasiMasyarakat?: boolean
    perkembanganKegiatanDelegasi?: boolean
    muasyarahDanAnjangsana?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariIII"]>

  export type LaporanSafariIIISelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    tingkatKeagamaanMasyarakat?: boolean
    teknisPemantauanPcPwBsr?: boolean
    partisipasiMasyarakat?: boolean
    perkembanganKegiatanDelegasi?: boolean
    muasyarahDanAnjangsana?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariIII"]>

  export type LaporanSafariIIISelectScalar = {
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    tingkatKeagamaanMasyarakat?: boolean
    teknisPemantauanPcPwBsr?: boolean
    partisipasiMasyarakat?: boolean
    perkembanganKegiatanDelegasi?: boolean
    muasyarahDanAnjangsana?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LaporanSafariIIIOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "panitiaSafariDaerahId" | "periode" | "status" | "tingkatKeagamaanMasyarakat" | "teknisPemantauanPcPwBsr" | "partisipasiMasyarakat" | "perkembanganKegiatanDelegasi" | "muasyarahDanAnjangsana" | "catatanPenerimaan" | "createdById" | "unitId" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["laporanSafariIII"]>
  export type LaporanSafariIIIInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIIIIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIIIIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $LaporanSafariIIIPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LaporanSafariIII"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      panitiaSafariDaerahId: string
      periode: string
      status: $Enums.StatusLaporanSafari
      tingkatKeagamaanMasyarakat: string | null
      teknisPemantauanPcPwBsr: string | null
      partisipasiMasyarakat: string | null
      perkembanganKegiatanDelegasi: string | null
      muasyarahDanAnjangsana: string | null
      catatanPenerimaan: string | null
      createdById: string
      unitId: string | null
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["laporanSafariIII"]>
    composites: {}
  }

  type LaporanSafariIIIGetPayload<S extends boolean | null | undefined | LaporanSafariIIIDefaultArgs> = $Result.GetResult<Prisma.$LaporanSafariIIIPayload, S>

  type LaporanSafariIIICountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LaporanSafariIIIFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LaporanSafariIIICountAggregateInputType | true
    }

  export interface LaporanSafariIIIDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LaporanSafariIII'], meta: { name: 'LaporanSafariIII' } }
    /**
     * Find zero or one LaporanSafariIII that matches the filter.
     * @param {LaporanSafariIIIFindUniqueArgs} args - Arguments to find a LaporanSafariIII
     * @example
     * // Get one LaporanSafariIII
     * const laporanSafariIII = await prisma.laporanSafariIII.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LaporanSafariIIIFindUniqueArgs>(args: SelectSubset<T, LaporanSafariIIIFindUniqueArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LaporanSafariIII that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LaporanSafariIIIFindUniqueOrThrowArgs} args - Arguments to find a LaporanSafariIII
     * @example
     * // Get one LaporanSafariIII
     * const laporanSafariIII = await prisma.laporanSafariIII.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LaporanSafariIIIFindUniqueOrThrowArgs>(args: SelectSubset<T, LaporanSafariIIIFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariIII that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIIFindFirstArgs} args - Arguments to find a LaporanSafariIII
     * @example
     * // Get one LaporanSafariIII
     * const laporanSafariIII = await prisma.laporanSafariIII.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LaporanSafariIIIFindFirstArgs>(args?: SelectSubset<T, LaporanSafariIIIFindFirstArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariIII that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIIFindFirstOrThrowArgs} args - Arguments to find a LaporanSafariIII
     * @example
     * // Get one LaporanSafariIII
     * const laporanSafariIII = await prisma.laporanSafariIII.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LaporanSafariIIIFindFirstOrThrowArgs>(args?: SelectSubset<T, LaporanSafariIIIFindFirstOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LaporanSafariIIIS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIIFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LaporanSafariIIIS
     * const laporanSafariIIIS = await prisma.laporanSafariIII.findMany()
     * 
     * // Get first 10 LaporanSafariIIIS
     * const laporanSafariIIIS = await prisma.laporanSafariIII.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const laporanSafariIIIWithIdOnly = await prisma.laporanSafariIII.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LaporanSafariIIIFindManyArgs>(args?: SelectSubset<T, LaporanSafariIIIFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LaporanSafariIII.
     * @param {LaporanSafariIIICreateArgs} args - Arguments to create a LaporanSafariIII.
     * @example
     * // Create one LaporanSafariIII
     * const LaporanSafariIII = await prisma.laporanSafariIII.create({
     *   data: {
     *     // ... data to create a LaporanSafariIII
     *   }
     * })
     * 
     */
    create<T extends LaporanSafariIIICreateArgs>(args: SelectSubset<T, LaporanSafariIIICreateArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LaporanSafariIIIS.
     * @param {LaporanSafariIIICreateManyArgs} args - Arguments to create many LaporanSafariIIIS.
     * @example
     * // Create many LaporanSafariIIIS
     * const laporanSafariIII = await prisma.laporanSafariIII.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LaporanSafariIIICreateManyArgs>(args?: SelectSubset<T, LaporanSafariIIICreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LaporanSafariIIIS and returns the data saved in the database.
     * @param {LaporanSafariIIICreateManyAndReturnArgs} args - Arguments to create many LaporanSafariIIIS.
     * @example
     * // Create many LaporanSafariIIIS
     * const laporanSafariIII = await prisma.laporanSafariIII.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LaporanSafariIIIS and only return the `id`
     * const laporanSafariIIIWithIdOnly = await prisma.laporanSafariIII.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LaporanSafariIIICreateManyAndReturnArgs>(args?: SelectSubset<T, LaporanSafariIIICreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LaporanSafariIII.
     * @param {LaporanSafariIIIDeleteArgs} args - Arguments to delete one LaporanSafariIII.
     * @example
     * // Delete one LaporanSafariIII
     * const LaporanSafariIII = await prisma.laporanSafariIII.delete({
     *   where: {
     *     // ... filter to delete one LaporanSafariIII
     *   }
     * })
     * 
     */
    delete<T extends LaporanSafariIIIDeleteArgs>(args: SelectSubset<T, LaporanSafariIIIDeleteArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LaporanSafariIII.
     * @param {LaporanSafariIIIUpdateArgs} args - Arguments to update one LaporanSafariIII.
     * @example
     * // Update one LaporanSafariIII
     * const laporanSafariIII = await prisma.laporanSafariIII.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LaporanSafariIIIUpdateArgs>(args: SelectSubset<T, LaporanSafariIIIUpdateArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LaporanSafariIIIS.
     * @param {LaporanSafariIIIDeleteManyArgs} args - Arguments to filter LaporanSafariIIIS to delete.
     * @example
     * // Delete a few LaporanSafariIIIS
     * const { count } = await prisma.laporanSafariIII.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LaporanSafariIIIDeleteManyArgs>(args?: SelectSubset<T, LaporanSafariIIIDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIIIS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIIUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LaporanSafariIIIS
     * const laporanSafariIII = await prisma.laporanSafariIII.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LaporanSafariIIIUpdateManyArgs>(args: SelectSubset<T, LaporanSafariIIIUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIIIS and returns the data updated in the database.
     * @param {LaporanSafariIIIUpdateManyAndReturnArgs} args - Arguments to update many LaporanSafariIIIS.
     * @example
     * // Update many LaporanSafariIIIS
     * const laporanSafariIII = await prisma.laporanSafariIII.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LaporanSafariIIIS and only return the `id`
     * const laporanSafariIIIWithIdOnly = await prisma.laporanSafariIII.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LaporanSafariIIIUpdateManyAndReturnArgs>(args: SelectSubset<T, LaporanSafariIIIUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LaporanSafariIII.
     * @param {LaporanSafariIIIUpsertArgs} args - Arguments to update or create a LaporanSafariIII.
     * @example
     * // Update or create a LaporanSafariIII
     * const laporanSafariIII = await prisma.laporanSafariIII.upsert({
     *   create: {
     *     // ... data to create a LaporanSafariIII
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LaporanSafariIII we want to update
     *   }
     * })
     */
    upsert<T extends LaporanSafariIIIUpsertArgs>(args: SelectSubset<T, LaporanSafariIIIUpsertArgs<ExtArgs>>): Prisma__LaporanSafariIIIClient<$Result.GetResult<Prisma.$LaporanSafariIIIPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LaporanSafariIIIS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIICountArgs} args - Arguments to filter LaporanSafariIIIS to count.
     * @example
     * // Count the number of LaporanSafariIIIS
     * const count = await prisma.laporanSafariIII.count({
     *   where: {
     *     // ... the filter for the LaporanSafariIIIS we want to count
     *   }
     * })
    **/
    count<T extends LaporanSafariIIICountArgs>(
      args?: Subset<T, LaporanSafariIIICountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LaporanSafariIIICountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LaporanSafariIII.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIIAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LaporanSafariIIIAggregateArgs>(args: Subset<T, LaporanSafariIIIAggregateArgs>): Prisma.PrismaPromise<GetLaporanSafariIIIAggregateType<T>>

    /**
     * Group by LaporanSafariIII.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIIIGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LaporanSafariIIIGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LaporanSafariIIIGroupByArgs['orderBy'] }
        : { orderBy?: LaporanSafariIIIGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LaporanSafariIIIGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLaporanSafariIIIGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LaporanSafariIII model
   */
  readonly fields: LaporanSafariIIIFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LaporanSafariIII.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LaporanSafariIIIClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LaporanSafariIII model
   */
  interface LaporanSafariIIIFieldRefs {
    readonly id: FieldRef<"LaporanSafariIII", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"LaporanSafariIII", 'String'>
    readonly periode: FieldRef<"LaporanSafariIII", 'String'>
    readonly status: FieldRef<"LaporanSafariIII", 'StatusLaporanSafari'>
    readonly tingkatKeagamaanMasyarakat: FieldRef<"LaporanSafariIII", 'String'>
    readonly teknisPemantauanPcPwBsr: FieldRef<"LaporanSafariIII", 'String'>
    readonly partisipasiMasyarakat: FieldRef<"LaporanSafariIII", 'String'>
    readonly perkembanganKegiatanDelegasi: FieldRef<"LaporanSafariIII", 'String'>
    readonly muasyarahDanAnjangsana: FieldRef<"LaporanSafariIII", 'String'>
    readonly catatanPenerimaan: FieldRef<"LaporanSafariIII", 'String'>
    readonly createdById: FieldRef<"LaporanSafariIII", 'String'>
    readonly unitId: FieldRef<"LaporanSafariIII", 'String'>
    readonly deletedAt: FieldRef<"LaporanSafariIII", 'DateTime'>
    readonly createdAt: FieldRef<"LaporanSafariIII", 'DateTime'>
    readonly updatedAt: FieldRef<"LaporanSafariIII", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LaporanSafariIII findUnique
   */
  export type LaporanSafariIIIFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIII to fetch.
     */
    where: LaporanSafariIIIWhereUniqueInput
  }

  /**
   * LaporanSafariIII findUniqueOrThrow
   */
  export type LaporanSafariIIIFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIII to fetch.
     */
    where: LaporanSafariIIIWhereUniqueInput
  }

  /**
   * LaporanSafariIII findFirst
   */
  export type LaporanSafariIIIFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIII to fetch.
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIIS to fetch.
     */
    orderBy?: LaporanSafariIIIOrderByWithRelationInput | LaporanSafariIIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIIIS.
     */
    cursor?: LaporanSafariIIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIIIS.
     */
    distinct?: LaporanSafariIIIScalarFieldEnum | LaporanSafariIIIScalarFieldEnum[]
  }

  /**
   * LaporanSafariIII findFirstOrThrow
   */
  export type LaporanSafariIIIFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIII to fetch.
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIIS to fetch.
     */
    orderBy?: LaporanSafariIIIOrderByWithRelationInput | LaporanSafariIIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIIIS.
     */
    cursor?: LaporanSafariIIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIIS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIIIS.
     */
    distinct?: LaporanSafariIIIScalarFieldEnum | LaporanSafariIIIScalarFieldEnum[]
  }

  /**
   * LaporanSafariIII findMany
   */
  export type LaporanSafariIIIFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIIIS to fetch.
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIIIS to fetch.
     */
    orderBy?: LaporanSafariIIIOrderByWithRelationInput | LaporanSafariIIIOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LaporanSafariIIIS.
     */
    cursor?: LaporanSafariIIIWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIIIS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIIIS.
     */
    skip?: number
    distinct?: LaporanSafariIIIScalarFieldEnum | LaporanSafariIIIScalarFieldEnum[]
  }

  /**
   * LaporanSafariIII create
   */
  export type LaporanSafariIIICreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * The data needed to create a LaporanSafariIII.
     */
    data: XOR<LaporanSafariIIICreateInput, LaporanSafariIIIUncheckedCreateInput>
  }

  /**
   * LaporanSafariIII createMany
   */
  export type LaporanSafariIIICreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LaporanSafariIIIS.
     */
    data: LaporanSafariIIICreateManyInput | LaporanSafariIIICreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LaporanSafariIII createManyAndReturn
   */
  export type LaporanSafariIIICreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * The data used to create many LaporanSafariIIIS.
     */
    data: LaporanSafariIIICreateManyInput | LaporanSafariIIICreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariIII update
   */
  export type LaporanSafariIIIUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * The data needed to update a LaporanSafariIII.
     */
    data: XOR<LaporanSafariIIIUpdateInput, LaporanSafariIIIUncheckedUpdateInput>
    /**
     * Choose, which LaporanSafariIII to update.
     */
    where: LaporanSafariIIIWhereUniqueInput
  }

  /**
   * LaporanSafariIII updateMany
   */
  export type LaporanSafariIIIUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LaporanSafariIIIS.
     */
    data: XOR<LaporanSafariIIIUpdateManyMutationInput, LaporanSafariIIIUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIIIS to update
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * Limit how many LaporanSafariIIIS to update.
     */
    limit?: number
  }

  /**
   * LaporanSafariIII updateManyAndReturn
   */
  export type LaporanSafariIIIUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * The data used to update LaporanSafariIIIS.
     */
    data: XOR<LaporanSafariIIIUpdateManyMutationInput, LaporanSafariIIIUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIIIS to update
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * Limit how many LaporanSafariIIIS to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariIII upsert
   */
  export type LaporanSafariIIIUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * The filter to search for the LaporanSafariIII to update in case it exists.
     */
    where: LaporanSafariIIIWhereUniqueInput
    /**
     * In case the LaporanSafariIII found by the `where` argument doesn't exist, create a new LaporanSafariIII with this data.
     */
    create: XOR<LaporanSafariIIICreateInput, LaporanSafariIIIUncheckedCreateInput>
    /**
     * In case the LaporanSafariIII was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LaporanSafariIIIUpdateInput, LaporanSafariIIIUncheckedUpdateInput>
  }

  /**
   * LaporanSafariIII delete
   */
  export type LaporanSafariIIIDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
    /**
     * Filter which LaporanSafariIII to delete.
     */
    where: LaporanSafariIIIWhereUniqueInput
  }

  /**
   * LaporanSafariIII deleteMany
   */
  export type LaporanSafariIIIDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariIIIS to delete
     */
    where?: LaporanSafariIIIWhereInput
    /**
     * Limit how many LaporanSafariIIIS to delete.
     */
    limit?: number
  }

  /**
   * LaporanSafariIII without action
   */
  export type LaporanSafariIIIDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIII
     */
    select?: LaporanSafariIIISelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIII
     */
    omit?: LaporanSafariIIIOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIIIInclude<ExtArgs> | null
  }


  /**
   * Model LaporanSafariIV
   */

  export type AggregateLaporanSafariIV = {
    _count: LaporanSafariIVCountAggregateOutputType | null
    _min: LaporanSafariIVMinAggregateOutputType | null
    _max: LaporanSafariIVMaxAggregateOutputType | null
  }

  export type LaporanSafariIVMinAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    laporanHasilSidak: string | null
    tanggapanMasyarakat: string | null
    tingkatDayaSerapMateri: string | null
    perkembanganProgramPanitia: string | null
    perkembanganMuasyarah: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIVMaxAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    laporanHasilSidak: string | null
    tanggapanMasyarakat: string | null
    tingkatDayaSerapMateri: string | null
    perkembanganProgramPanitia: string | null
    perkembanganMuasyarah: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariIVCountAggregateOutputType = {
    id: number
    panitiaSafariDaerahId: number
    periode: number
    status: number
    laporanHasilSidak: number
    tanggapanMasyarakat: number
    tingkatDayaSerapMateri: number
    perkembanganProgramPanitia: number
    perkembanganMuasyarah: number
    catatanPenerimaan: number
    createdById: number
    unitId: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LaporanSafariIVMinAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    laporanHasilSidak?: true
    tanggapanMasyarakat?: true
    tingkatDayaSerapMateri?: true
    perkembanganProgramPanitia?: true
    perkembanganMuasyarah?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIVMaxAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    laporanHasilSidak?: true
    tanggapanMasyarakat?: true
    tingkatDayaSerapMateri?: true
    perkembanganProgramPanitia?: true
    perkembanganMuasyarah?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariIVCountAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    laporanHasilSidak?: true
    tanggapanMasyarakat?: true
    tingkatDayaSerapMateri?: true
    perkembanganProgramPanitia?: true
    perkembanganMuasyarah?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LaporanSafariIVAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariIV to aggregate.
     */
    where?: LaporanSafariIVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIVS to fetch.
     */
    orderBy?: LaporanSafariIVOrderByWithRelationInput | LaporanSafariIVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LaporanSafariIVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIVS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LaporanSafariIVS
    **/
    _count?: true | LaporanSafariIVCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LaporanSafariIVMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LaporanSafariIVMaxAggregateInputType
  }

  export type GetLaporanSafariIVAggregateType<T extends LaporanSafariIVAggregateArgs> = {
        [P in keyof T & keyof AggregateLaporanSafariIV]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLaporanSafariIV[P]>
      : GetScalarType<T[P], AggregateLaporanSafariIV[P]>
  }




  export type LaporanSafariIVGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariIVWhereInput
    orderBy?: LaporanSafariIVOrderByWithAggregationInput | LaporanSafariIVOrderByWithAggregationInput[]
    by: LaporanSafariIVScalarFieldEnum[] | LaporanSafariIVScalarFieldEnum
    having?: LaporanSafariIVScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LaporanSafariIVCountAggregateInputType | true
    _min?: LaporanSafariIVMinAggregateInputType
    _max?: LaporanSafariIVMaxAggregateInputType
  }

  export type LaporanSafariIVGroupByOutputType = {
    id: string
    panitiaSafariDaerahId: string
    periode: string
    status: $Enums.StatusLaporanSafari
    laporanHasilSidak: string | null
    tanggapanMasyarakat: string | null
    tingkatDayaSerapMateri: string | null
    perkembanganProgramPanitia: string | null
    perkembanganMuasyarah: string | null
    catatanPenerimaan: string | null
    createdById: string
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: LaporanSafariIVCountAggregateOutputType | null
    _min: LaporanSafariIVMinAggregateOutputType | null
    _max: LaporanSafariIVMaxAggregateOutputType | null
  }

  type GetLaporanSafariIVGroupByPayload<T extends LaporanSafariIVGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LaporanSafariIVGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LaporanSafariIVGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LaporanSafariIVGroupByOutputType[P]>
            : GetScalarType<T[P], LaporanSafariIVGroupByOutputType[P]>
        }
      >
    >


  export type LaporanSafariIVSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    laporanHasilSidak?: boolean
    tanggapanMasyarakat?: boolean
    tingkatDayaSerapMateri?: boolean
    perkembanganProgramPanitia?: boolean
    perkembanganMuasyarah?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariIV"]>

  export type LaporanSafariIVSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    laporanHasilSidak?: boolean
    tanggapanMasyarakat?: boolean
    tingkatDayaSerapMateri?: boolean
    perkembanganProgramPanitia?: boolean
    perkembanganMuasyarah?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariIV"]>

  export type LaporanSafariIVSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    laporanHasilSidak?: boolean
    tanggapanMasyarakat?: boolean
    tingkatDayaSerapMateri?: boolean
    perkembanganProgramPanitia?: boolean
    perkembanganMuasyarah?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariIV"]>

  export type LaporanSafariIVSelectScalar = {
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    laporanHasilSidak?: boolean
    tanggapanMasyarakat?: boolean
    tingkatDayaSerapMateri?: boolean
    perkembanganProgramPanitia?: boolean
    perkembanganMuasyarah?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LaporanSafariIVOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "panitiaSafariDaerahId" | "periode" | "status" | "laporanHasilSidak" | "tanggapanMasyarakat" | "tingkatDayaSerapMateri" | "perkembanganProgramPanitia" | "perkembanganMuasyarah" | "catatanPenerimaan" | "createdById" | "unitId" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["laporanSafariIV"]>
  export type LaporanSafariIVInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIVIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariIVIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $LaporanSafariIVPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LaporanSafariIV"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      panitiaSafariDaerahId: string
      periode: string
      status: $Enums.StatusLaporanSafari
      laporanHasilSidak: string | null
      tanggapanMasyarakat: string | null
      tingkatDayaSerapMateri: string | null
      perkembanganProgramPanitia: string | null
      perkembanganMuasyarah: string | null
      catatanPenerimaan: string | null
      createdById: string
      unitId: string | null
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["laporanSafariIV"]>
    composites: {}
  }

  type LaporanSafariIVGetPayload<S extends boolean | null | undefined | LaporanSafariIVDefaultArgs> = $Result.GetResult<Prisma.$LaporanSafariIVPayload, S>

  type LaporanSafariIVCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LaporanSafariIVFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LaporanSafariIVCountAggregateInputType | true
    }

  export interface LaporanSafariIVDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LaporanSafariIV'], meta: { name: 'LaporanSafariIV' } }
    /**
     * Find zero or one LaporanSafariIV that matches the filter.
     * @param {LaporanSafariIVFindUniqueArgs} args - Arguments to find a LaporanSafariIV
     * @example
     * // Get one LaporanSafariIV
     * const laporanSafariIV = await prisma.laporanSafariIV.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LaporanSafariIVFindUniqueArgs>(args: SelectSubset<T, LaporanSafariIVFindUniqueArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LaporanSafariIV that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LaporanSafariIVFindUniqueOrThrowArgs} args - Arguments to find a LaporanSafariIV
     * @example
     * // Get one LaporanSafariIV
     * const laporanSafariIV = await prisma.laporanSafariIV.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LaporanSafariIVFindUniqueOrThrowArgs>(args: SelectSubset<T, LaporanSafariIVFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariIV that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVFindFirstArgs} args - Arguments to find a LaporanSafariIV
     * @example
     * // Get one LaporanSafariIV
     * const laporanSafariIV = await prisma.laporanSafariIV.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LaporanSafariIVFindFirstArgs>(args?: SelectSubset<T, LaporanSafariIVFindFirstArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariIV that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVFindFirstOrThrowArgs} args - Arguments to find a LaporanSafariIV
     * @example
     * // Get one LaporanSafariIV
     * const laporanSafariIV = await prisma.laporanSafariIV.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LaporanSafariIVFindFirstOrThrowArgs>(args?: SelectSubset<T, LaporanSafariIVFindFirstOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LaporanSafariIVS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LaporanSafariIVS
     * const laporanSafariIVS = await prisma.laporanSafariIV.findMany()
     * 
     * // Get first 10 LaporanSafariIVS
     * const laporanSafariIVS = await prisma.laporanSafariIV.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const laporanSafariIVWithIdOnly = await prisma.laporanSafariIV.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LaporanSafariIVFindManyArgs>(args?: SelectSubset<T, LaporanSafariIVFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LaporanSafariIV.
     * @param {LaporanSafariIVCreateArgs} args - Arguments to create a LaporanSafariIV.
     * @example
     * // Create one LaporanSafariIV
     * const LaporanSafariIV = await prisma.laporanSafariIV.create({
     *   data: {
     *     // ... data to create a LaporanSafariIV
     *   }
     * })
     * 
     */
    create<T extends LaporanSafariIVCreateArgs>(args: SelectSubset<T, LaporanSafariIVCreateArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LaporanSafariIVS.
     * @param {LaporanSafariIVCreateManyArgs} args - Arguments to create many LaporanSafariIVS.
     * @example
     * // Create many LaporanSafariIVS
     * const laporanSafariIV = await prisma.laporanSafariIV.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LaporanSafariIVCreateManyArgs>(args?: SelectSubset<T, LaporanSafariIVCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LaporanSafariIVS and returns the data saved in the database.
     * @param {LaporanSafariIVCreateManyAndReturnArgs} args - Arguments to create many LaporanSafariIVS.
     * @example
     * // Create many LaporanSafariIVS
     * const laporanSafariIV = await prisma.laporanSafariIV.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LaporanSafariIVS and only return the `id`
     * const laporanSafariIVWithIdOnly = await prisma.laporanSafariIV.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LaporanSafariIVCreateManyAndReturnArgs>(args?: SelectSubset<T, LaporanSafariIVCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LaporanSafariIV.
     * @param {LaporanSafariIVDeleteArgs} args - Arguments to delete one LaporanSafariIV.
     * @example
     * // Delete one LaporanSafariIV
     * const LaporanSafariIV = await prisma.laporanSafariIV.delete({
     *   where: {
     *     // ... filter to delete one LaporanSafariIV
     *   }
     * })
     * 
     */
    delete<T extends LaporanSafariIVDeleteArgs>(args: SelectSubset<T, LaporanSafariIVDeleteArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LaporanSafariIV.
     * @param {LaporanSafariIVUpdateArgs} args - Arguments to update one LaporanSafariIV.
     * @example
     * // Update one LaporanSafariIV
     * const laporanSafariIV = await prisma.laporanSafariIV.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LaporanSafariIVUpdateArgs>(args: SelectSubset<T, LaporanSafariIVUpdateArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LaporanSafariIVS.
     * @param {LaporanSafariIVDeleteManyArgs} args - Arguments to filter LaporanSafariIVS to delete.
     * @example
     * // Delete a few LaporanSafariIVS
     * const { count } = await prisma.laporanSafariIV.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LaporanSafariIVDeleteManyArgs>(args?: SelectSubset<T, LaporanSafariIVDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIVS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LaporanSafariIVS
     * const laporanSafariIV = await prisma.laporanSafariIV.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LaporanSafariIVUpdateManyArgs>(args: SelectSubset<T, LaporanSafariIVUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariIVS and returns the data updated in the database.
     * @param {LaporanSafariIVUpdateManyAndReturnArgs} args - Arguments to update many LaporanSafariIVS.
     * @example
     * // Update many LaporanSafariIVS
     * const laporanSafariIV = await prisma.laporanSafariIV.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LaporanSafariIVS and only return the `id`
     * const laporanSafariIVWithIdOnly = await prisma.laporanSafariIV.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LaporanSafariIVUpdateManyAndReturnArgs>(args: SelectSubset<T, LaporanSafariIVUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LaporanSafariIV.
     * @param {LaporanSafariIVUpsertArgs} args - Arguments to update or create a LaporanSafariIV.
     * @example
     * // Update or create a LaporanSafariIV
     * const laporanSafariIV = await prisma.laporanSafariIV.upsert({
     *   create: {
     *     // ... data to create a LaporanSafariIV
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LaporanSafariIV we want to update
     *   }
     * })
     */
    upsert<T extends LaporanSafariIVUpsertArgs>(args: SelectSubset<T, LaporanSafariIVUpsertArgs<ExtArgs>>): Prisma__LaporanSafariIVClient<$Result.GetResult<Prisma.$LaporanSafariIVPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LaporanSafariIVS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVCountArgs} args - Arguments to filter LaporanSafariIVS to count.
     * @example
     * // Count the number of LaporanSafariIVS
     * const count = await prisma.laporanSafariIV.count({
     *   where: {
     *     // ... the filter for the LaporanSafariIVS we want to count
     *   }
     * })
    **/
    count<T extends LaporanSafariIVCountArgs>(
      args?: Subset<T, LaporanSafariIVCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LaporanSafariIVCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LaporanSafariIV.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LaporanSafariIVAggregateArgs>(args: Subset<T, LaporanSafariIVAggregateArgs>): Prisma.PrismaPromise<GetLaporanSafariIVAggregateType<T>>

    /**
     * Group by LaporanSafariIV.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariIVGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LaporanSafariIVGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LaporanSafariIVGroupByArgs['orderBy'] }
        : { orderBy?: LaporanSafariIVGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LaporanSafariIVGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLaporanSafariIVGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LaporanSafariIV model
   */
  readonly fields: LaporanSafariIVFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LaporanSafariIV.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LaporanSafariIVClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LaporanSafariIV model
   */
  interface LaporanSafariIVFieldRefs {
    readonly id: FieldRef<"LaporanSafariIV", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"LaporanSafariIV", 'String'>
    readonly periode: FieldRef<"LaporanSafariIV", 'String'>
    readonly status: FieldRef<"LaporanSafariIV", 'StatusLaporanSafari'>
    readonly laporanHasilSidak: FieldRef<"LaporanSafariIV", 'String'>
    readonly tanggapanMasyarakat: FieldRef<"LaporanSafariIV", 'String'>
    readonly tingkatDayaSerapMateri: FieldRef<"LaporanSafariIV", 'String'>
    readonly perkembanganProgramPanitia: FieldRef<"LaporanSafariIV", 'String'>
    readonly perkembanganMuasyarah: FieldRef<"LaporanSafariIV", 'String'>
    readonly catatanPenerimaan: FieldRef<"LaporanSafariIV", 'String'>
    readonly createdById: FieldRef<"LaporanSafariIV", 'String'>
    readonly unitId: FieldRef<"LaporanSafariIV", 'String'>
    readonly deletedAt: FieldRef<"LaporanSafariIV", 'DateTime'>
    readonly createdAt: FieldRef<"LaporanSafariIV", 'DateTime'>
    readonly updatedAt: FieldRef<"LaporanSafariIV", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LaporanSafariIV findUnique
   */
  export type LaporanSafariIVFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIV to fetch.
     */
    where: LaporanSafariIVWhereUniqueInput
  }

  /**
   * LaporanSafariIV findUniqueOrThrow
   */
  export type LaporanSafariIVFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIV to fetch.
     */
    where: LaporanSafariIVWhereUniqueInput
  }

  /**
   * LaporanSafariIV findFirst
   */
  export type LaporanSafariIVFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIV to fetch.
     */
    where?: LaporanSafariIVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIVS to fetch.
     */
    orderBy?: LaporanSafariIVOrderByWithRelationInput | LaporanSafariIVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIVS.
     */
    cursor?: LaporanSafariIVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIVS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIVS.
     */
    distinct?: LaporanSafariIVScalarFieldEnum | LaporanSafariIVScalarFieldEnum[]
  }

  /**
   * LaporanSafariIV findFirstOrThrow
   */
  export type LaporanSafariIVFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIV to fetch.
     */
    where?: LaporanSafariIVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIVS to fetch.
     */
    orderBy?: LaporanSafariIVOrderByWithRelationInput | LaporanSafariIVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariIVS.
     */
    cursor?: LaporanSafariIVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIVS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariIVS.
     */
    distinct?: LaporanSafariIVScalarFieldEnum | LaporanSafariIVScalarFieldEnum[]
  }

  /**
   * LaporanSafariIV findMany
   */
  export type LaporanSafariIVFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariIVS to fetch.
     */
    where?: LaporanSafariIVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariIVS to fetch.
     */
    orderBy?: LaporanSafariIVOrderByWithRelationInput | LaporanSafariIVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LaporanSafariIVS.
     */
    cursor?: LaporanSafariIVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariIVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariIVS.
     */
    skip?: number
    distinct?: LaporanSafariIVScalarFieldEnum | LaporanSafariIVScalarFieldEnum[]
  }

  /**
   * LaporanSafariIV create
   */
  export type LaporanSafariIVCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * The data needed to create a LaporanSafariIV.
     */
    data: XOR<LaporanSafariIVCreateInput, LaporanSafariIVUncheckedCreateInput>
  }

  /**
   * LaporanSafariIV createMany
   */
  export type LaporanSafariIVCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LaporanSafariIVS.
     */
    data: LaporanSafariIVCreateManyInput | LaporanSafariIVCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LaporanSafariIV createManyAndReturn
   */
  export type LaporanSafariIVCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * The data used to create many LaporanSafariIVS.
     */
    data: LaporanSafariIVCreateManyInput | LaporanSafariIVCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariIV update
   */
  export type LaporanSafariIVUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * The data needed to update a LaporanSafariIV.
     */
    data: XOR<LaporanSafariIVUpdateInput, LaporanSafariIVUncheckedUpdateInput>
    /**
     * Choose, which LaporanSafariIV to update.
     */
    where: LaporanSafariIVWhereUniqueInput
  }

  /**
   * LaporanSafariIV updateMany
   */
  export type LaporanSafariIVUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LaporanSafariIVS.
     */
    data: XOR<LaporanSafariIVUpdateManyMutationInput, LaporanSafariIVUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIVS to update
     */
    where?: LaporanSafariIVWhereInput
    /**
     * Limit how many LaporanSafariIVS to update.
     */
    limit?: number
  }

  /**
   * LaporanSafariIV updateManyAndReturn
   */
  export type LaporanSafariIVUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * The data used to update LaporanSafariIVS.
     */
    data: XOR<LaporanSafariIVUpdateManyMutationInput, LaporanSafariIVUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariIVS to update
     */
    where?: LaporanSafariIVWhereInput
    /**
     * Limit how many LaporanSafariIVS to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariIV upsert
   */
  export type LaporanSafariIVUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * The filter to search for the LaporanSafariIV to update in case it exists.
     */
    where: LaporanSafariIVWhereUniqueInput
    /**
     * In case the LaporanSafariIV found by the `where` argument doesn't exist, create a new LaporanSafariIV with this data.
     */
    create: XOR<LaporanSafariIVCreateInput, LaporanSafariIVUncheckedCreateInput>
    /**
     * In case the LaporanSafariIV was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LaporanSafariIVUpdateInput, LaporanSafariIVUncheckedUpdateInput>
  }

  /**
   * LaporanSafariIV delete
   */
  export type LaporanSafariIVDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
    /**
     * Filter which LaporanSafariIV to delete.
     */
    where: LaporanSafariIVWhereUniqueInput
  }

  /**
   * LaporanSafariIV deleteMany
   */
  export type LaporanSafariIVDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariIVS to delete
     */
    where?: LaporanSafariIVWhereInput
    /**
     * Limit how many LaporanSafariIVS to delete.
     */
    limit?: number
  }

  /**
   * LaporanSafariIV without action
   */
  export type LaporanSafariIVDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariIV
     */
    select?: LaporanSafariIVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariIV
     */
    omit?: LaporanSafariIVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariIVInclude<ExtArgs> | null
  }


  /**
   * Model LaporanSafariV
   */

  export type AggregateLaporanSafariV = {
    _count: LaporanSafariVCountAggregateOutputType | null
    _min: LaporanSafariVMinAggregateOutputType | null
    _max: LaporanSafariVMaxAggregateOutputType | null
  }

  export type LaporanSafariVMinAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    teknisPenutupanDanPemulangan: string | null
    validasiDataDelegasi: string | null
    masukanDariMasyarakat: string | null
    tindakLanjut: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariVMaxAggregateOutputType = {
    id: string | null
    panitiaSafariDaerahId: string | null
    periode: string | null
    status: $Enums.StatusLaporanSafari | null
    teknisPenutupanDanPemulangan: string | null
    validasiDataDelegasi: string | null
    masukanDariMasyarakat: string | null
    tindakLanjut: string | null
    catatanPenerimaan: string | null
    createdById: string | null
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type LaporanSafariVCountAggregateOutputType = {
    id: number
    panitiaSafariDaerahId: number
    periode: number
    status: number
    teknisPenutupanDanPemulangan: number
    validasiDataDelegasi: number
    masukanDariMasyarakat: number
    tindakLanjut: number
    catatanPenerimaan: number
    createdById: number
    unitId: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type LaporanSafariVMinAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    teknisPenutupanDanPemulangan?: true
    validasiDataDelegasi?: true
    masukanDariMasyarakat?: true
    tindakLanjut?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariVMaxAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    teknisPenutupanDanPemulangan?: true
    validasiDataDelegasi?: true
    masukanDariMasyarakat?: true
    tindakLanjut?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type LaporanSafariVCountAggregateInputType = {
    id?: true
    panitiaSafariDaerahId?: true
    periode?: true
    status?: true
    teknisPenutupanDanPemulangan?: true
    validasiDataDelegasi?: true
    masukanDariMasyarakat?: true
    tindakLanjut?: true
    catatanPenerimaan?: true
    createdById?: true
    unitId?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type LaporanSafariVAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariV to aggregate.
     */
    where?: LaporanSafariVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariVS to fetch.
     */
    orderBy?: LaporanSafariVOrderByWithRelationInput | LaporanSafariVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LaporanSafariVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariVS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LaporanSafariVS
    **/
    _count?: true | LaporanSafariVCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LaporanSafariVMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LaporanSafariVMaxAggregateInputType
  }

  export type GetLaporanSafariVAggregateType<T extends LaporanSafariVAggregateArgs> = {
        [P in keyof T & keyof AggregateLaporanSafariV]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLaporanSafariV[P]>
      : GetScalarType<T[P], AggregateLaporanSafariV[P]>
  }




  export type LaporanSafariVGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LaporanSafariVWhereInput
    orderBy?: LaporanSafariVOrderByWithAggregationInput | LaporanSafariVOrderByWithAggregationInput[]
    by: LaporanSafariVScalarFieldEnum[] | LaporanSafariVScalarFieldEnum
    having?: LaporanSafariVScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LaporanSafariVCountAggregateInputType | true
    _min?: LaporanSafariVMinAggregateInputType
    _max?: LaporanSafariVMaxAggregateInputType
  }

  export type LaporanSafariVGroupByOutputType = {
    id: string
    panitiaSafariDaerahId: string
    periode: string
    status: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan: string | null
    validasiDataDelegasi: string | null
    masukanDariMasyarakat: string | null
    tindakLanjut: string | null
    catatanPenerimaan: string | null
    createdById: string
    unitId: string | null
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: LaporanSafariVCountAggregateOutputType | null
    _min: LaporanSafariVMinAggregateOutputType | null
    _max: LaporanSafariVMaxAggregateOutputType | null
  }

  type GetLaporanSafariVGroupByPayload<T extends LaporanSafariVGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LaporanSafariVGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LaporanSafariVGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LaporanSafariVGroupByOutputType[P]>
            : GetScalarType<T[P], LaporanSafariVGroupByOutputType[P]>
        }
      >
    >


  export type LaporanSafariVSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    teknisPenutupanDanPemulangan?: boolean
    validasiDataDelegasi?: boolean
    masukanDariMasyarakat?: boolean
    tindakLanjut?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariV"]>

  export type LaporanSafariVSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    teknisPenutupanDanPemulangan?: boolean
    validasiDataDelegasi?: boolean
    masukanDariMasyarakat?: boolean
    tindakLanjut?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariV"]>

  export type LaporanSafariVSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    teknisPenutupanDanPemulangan?: boolean
    validasiDataDelegasi?: boolean
    masukanDariMasyarakat?: boolean
    tindakLanjut?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["laporanSafariV"]>

  export type LaporanSafariVSelectScalar = {
    id?: boolean
    panitiaSafariDaerahId?: boolean
    periode?: boolean
    status?: boolean
    teknisPenutupanDanPemulangan?: boolean
    validasiDataDelegasi?: boolean
    masukanDariMasyarakat?: boolean
    tindakLanjut?: boolean
    catatanPenerimaan?: boolean
    createdById?: boolean
    unitId?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type LaporanSafariVOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "panitiaSafariDaerahId" | "periode" | "status" | "teknisPenutupanDanPemulangan" | "validasiDataDelegasi" | "masukanDariMasyarakat" | "tindakLanjut" | "catatanPenerimaan" | "createdById" | "unitId" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["laporanSafariV"]>
  export type LaporanSafariVInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariVIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }
  export type LaporanSafariVIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    panitiaSafariDaerah?: boolean | PanitiaSafariDaerahDefaultArgs<ExtArgs>
  }

  export type $LaporanSafariVPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LaporanSafariV"
    objects: {
      panitiaSafariDaerah: Prisma.$PanitiaSafariDaerahPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      panitiaSafariDaerahId: string
      periode: string
      status: $Enums.StatusLaporanSafari
      teknisPenutupanDanPemulangan: string | null
      validasiDataDelegasi: string | null
      masukanDariMasyarakat: string | null
      tindakLanjut: string | null
      catatanPenerimaan: string | null
      createdById: string
      unitId: string | null
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["laporanSafariV"]>
    composites: {}
  }

  type LaporanSafariVGetPayload<S extends boolean | null | undefined | LaporanSafariVDefaultArgs> = $Result.GetResult<Prisma.$LaporanSafariVPayload, S>

  type LaporanSafariVCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<LaporanSafariVFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LaporanSafariVCountAggregateInputType | true
    }

  export interface LaporanSafariVDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LaporanSafariV'], meta: { name: 'LaporanSafariV' } }
    /**
     * Find zero or one LaporanSafariV that matches the filter.
     * @param {LaporanSafariVFindUniqueArgs} args - Arguments to find a LaporanSafariV
     * @example
     * // Get one LaporanSafariV
     * const laporanSafariV = await prisma.laporanSafariV.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LaporanSafariVFindUniqueArgs>(args: SelectSubset<T, LaporanSafariVFindUniqueArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one LaporanSafariV that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {LaporanSafariVFindUniqueOrThrowArgs} args - Arguments to find a LaporanSafariV
     * @example
     * // Get one LaporanSafariV
     * const laporanSafariV = await prisma.laporanSafariV.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LaporanSafariVFindUniqueOrThrowArgs>(args: SelectSubset<T, LaporanSafariVFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariV that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVFindFirstArgs} args - Arguments to find a LaporanSafariV
     * @example
     * // Get one LaporanSafariV
     * const laporanSafariV = await prisma.laporanSafariV.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LaporanSafariVFindFirstArgs>(args?: SelectSubset<T, LaporanSafariVFindFirstArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first LaporanSafariV that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVFindFirstOrThrowArgs} args - Arguments to find a LaporanSafariV
     * @example
     * // Get one LaporanSafariV
     * const laporanSafariV = await prisma.laporanSafariV.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LaporanSafariVFindFirstOrThrowArgs>(args?: SelectSubset<T, LaporanSafariVFindFirstOrThrowArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more LaporanSafariVS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LaporanSafariVS
     * const laporanSafariVS = await prisma.laporanSafariV.findMany()
     * 
     * // Get first 10 LaporanSafariVS
     * const laporanSafariVS = await prisma.laporanSafariV.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const laporanSafariVWithIdOnly = await prisma.laporanSafariV.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LaporanSafariVFindManyArgs>(args?: SelectSubset<T, LaporanSafariVFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a LaporanSafariV.
     * @param {LaporanSafariVCreateArgs} args - Arguments to create a LaporanSafariV.
     * @example
     * // Create one LaporanSafariV
     * const LaporanSafariV = await prisma.laporanSafariV.create({
     *   data: {
     *     // ... data to create a LaporanSafariV
     *   }
     * })
     * 
     */
    create<T extends LaporanSafariVCreateArgs>(args: SelectSubset<T, LaporanSafariVCreateArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many LaporanSafariVS.
     * @param {LaporanSafariVCreateManyArgs} args - Arguments to create many LaporanSafariVS.
     * @example
     * // Create many LaporanSafariVS
     * const laporanSafariV = await prisma.laporanSafariV.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LaporanSafariVCreateManyArgs>(args?: SelectSubset<T, LaporanSafariVCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LaporanSafariVS and returns the data saved in the database.
     * @param {LaporanSafariVCreateManyAndReturnArgs} args - Arguments to create many LaporanSafariVS.
     * @example
     * // Create many LaporanSafariVS
     * const laporanSafariV = await prisma.laporanSafariV.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LaporanSafariVS and only return the `id`
     * const laporanSafariVWithIdOnly = await prisma.laporanSafariV.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LaporanSafariVCreateManyAndReturnArgs>(args?: SelectSubset<T, LaporanSafariVCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a LaporanSafariV.
     * @param {LaporanSafariVDeleteArgs} args - Arguments to delete one LaporanSafariV.
     * @example
     * // Delete one LaporanSafariV
     * const LaporanSafariV = await prisma.laporanSafariV.delete({
     *   where: {
     *     // ... filter to delete one LaporanSafariV
     *   }
     * })
     * 
     */
    delete<T extends LaporanSafariVDeleteArgs>(args: SelectSubset<T, LaporanSafariVDeleteArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one LaporanSafariV.
     * @param {LaporanSafariVUpdateArgs} args - Arguments to update one LaporanSafariV.
     * @example
     * // Update one LaporanSafariV
     * const laporanSafariV = await prisma.laporanSafariV.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LaporanSafariVUpdateArgs>(args: SelectSubset<T, LaporanSafariVUpdateArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more LaporanSafariVS.
     * @param {LaporanSafariVDeleteManyArgs} args - Arguments to filter LaporanSafariVS to delete.
     * @example
     * // Delete a few LaporanSafariVS
     * const { count } = await prisma.laporanSafariV.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LaporanSafariVDeleteManyArgs>(args?: SelectSubset<T, LaporanSafariVDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariVS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LaporanSafariVS
     * const laporanSafariV = await prisma.laporanSafariV.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LaporanSafariVUpdateManyArgs>(args: SelectSubset<T, LaporanSafariVUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LaporanSafariVS and returns the data updated in the database.
     * @param {LaporanSafariVUpdateManyAndReturnArgs} args - Arguments to update many LaporanSafariVS.
     * @example
     * // Update many LaporanSafariVS
     * const laporanSafariV = await prisma.laporanSafariV.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more LaporanSafariVS and only return the `id`
     * const laporanSafariVWithIdOnly = await prisma.laporanSafariV.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends LaporanSafariVUpdateManyAndReturnArgs>(args: SelectSubset<T, LaporanSafariVUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one LaporanSafariV.
     * @param {LaporanSafariVUpsertArgs} args - Arguments to update or create a LaporanSafariV.
     * @example
     * // Update or create a LaporanSafariV
     * const laporanSafariV = await prisma.laporanSafariV.upsert({
     *   create: {
     *     // ... data to create a LaporanSafariV
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LaporanSafariV we want to update
     *   }
     * })
     */
    upsert<T extends LaporanSafariVUpsertArgs>(args: SelectSubset<T, LaporanSafariVUpsertArgs<ExtArgs>>): Prisma__LaporanSafariVClient<$Result.GetResult<Prisma.$LaporanSafariVPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of LaporanSafariVS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVCountArgs} args - Arguments to filter LaporanSafariVS to count.
     * @example
     * // Count the number of LaporanSafariVS
     * const count = await prisma.laporanSafariV.count({
     *   where: {
     *     // ... the filter for the LaporanSafariVS we want to count
     *   }
     * })
    **/
    count<T extends LaporanSafariVCountArgs>(
      args?: Subset<T, LaporanSafariVCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LaporanSafariVCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LaporanSafariV.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LaporanSafariVAggregateArgs>(args: Subset<T, LaporanSafariVAggregateArgs>): Prisma.PrismaPromise<GetLaporanSafariVAggregateType<T>>

    /**
     * Group by LaporanSafariV.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LaporanSafariVGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LaporanSafariVGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LaporanSafariVGroupByArgs['orderBy'] }
        : { orderBy?: LaporanSafariVGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LaporanSafariVGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLaporanSafariVGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LaporanSafariV model
   */
  readonly fields: LaporanSafariVFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LaporanSafariV.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LaporanSafariVClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    panitiaSafariDaerah<T extends PanitiaSafariDaerahDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PanitiaSafariDaerahDefaultArgs<ExtArgs>>): Prisma__PanitiaSafariDaerahClient<$Result.GetResult<Prisma.$PanitiaSafariDaerahPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LaporanSafariV model
   */
  interface LaporanSafariVFieldRefs {
    readonly id: FieldRef<"LaporanSafariV", 'String'>
    readonly panitiaSafariDaerahId: FieldRef<"LaporanSafariV", 'String'>
    readonly periode: FieldRef<"LaporanSafariV", 'String'>
    readonly status: FieldRef<"LaporanSafariV", 'StatusLaporanSafari'>
    readonly teknisPenutupanDanPemulangan: FieldRef<"LaporanSafariV", 'String'>
    readonly validasiDataDelegasi: FieldRef<"LaporanSafariV", 'String'>
    readonly masukanDariMasyarakat: FieldRef<"LaporanSafariV", 'String'>
    readonly tindakLanjut: FieldRef<"LaporanSafariV", 'String'>
    readonly catatanPenerimaan: FieldRef<"LaporanSafariV", 'String'>
    readonly createdById: FieldRef<"LaporanSafariV", 'String'>
    readonly unitId: FieldRef<"LaporanSafariV", 'String'>
    readonly deletedAt: FieldRef<"LaporanSafariV", 'DateTime'>
    readonly createdAt: FieldRef<"LaporanSafariV", 'DateTime'>
    readonly updatedAt: FieldRef<"LaporanSafariV", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LaporanSafariV findUnique
   */
  export type LaporanSafariVFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariV to fetch.
     */
    where: LaporanSafariVWhereUniqueInput
  }

  /**
   * LaporanSafariV findUniqueOrThrow
   */
  export type LaporanSafariVFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariV to fetch.
     */
    where: LaporanSafariVWhereUniqueInput
  }

  /**
   * LaporanSafariV findFirst
   */
  export type LaporanSafariVFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariV to fetch.
     */
    where?: LaporanSafariVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariVS to fetch.
     */
    orderBy?: LaporanSafariVOrderByWithRelationInput | LaporanSafariVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariVS.
     */
    cursor?: LaporanSafariVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariVS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariVS.
     */
    distinct?: LaporanSafariVScalarFieldEnum | LaporanSafariVScalarFieldEnum[]
  }

  /**
   * LaporanSafariV findFirstOrThrow
   */
  export type LaporanSafariVFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariV to fetch.
     */
    where?: LaporanSafariVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariVS to fetch.
     */
    orderBy?: LaporanSafariVOrderByWithRelationInput | LaporanSafariVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LaporanSafariVS.
     */
    cursor?: LaporanSafariVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariVS.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LaporanSafariVS.
     */
    distinct?: LaporanSafariVScalarFieldEnum | LaporanSafariVScalarFieldEnum[]
  }

  /**
   * LaporanSafariV findMany
   */
  export type LaporanSafariVFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * Filter, which LaporanSafariVS to fetch.
     */
    where?: LaporanSafariVWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LaporanSafariVS to fetch.
     */
    orderBy?: LaporanSafariVOrderByWithRelationInput | LaporanSafariVOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LaporanSafariVS.
     */
    cursor?: LaporanSafariVWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LaporanSafariVS from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LaporanSafariVS.
     */
    skip?: number
    distinct?: LaporanSafariVScalarFieldEnum | LaporanSafariVScalarFieldEnum[]
  }

  /**
   * LaporanSafariV create
   */
  export type LaporanSafariVCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * The data needed to create a LaporanSafariV.
     */
    data: XOR<LaporanSafariVCreateInput, LaporanSafariVUncheckedCreateInput>
  }

  /**
   * LaporanSafariV createMany
   */
  export type LaporanSafariVCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LaporanSafariVS.
     */
    data: LaporanSafariVCreateManyInput | LaporanSafariVCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * LaporanSafariV createManyAndReturn
   */
  export type LaporanSafariVCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * The data used to create many LaporanSafariVS.
     */
    data: LaporanSafariVCreateManyInput | LaporanSafariVCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariV update
   */
  export type LaporanSafariVUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * The data needed to update a LaporanSafariV.
     */
    data: XOR<LaporanSafariVUpdateInput, LaporanSafariVUncheckedUpdateInput>
    /**
     * Choose, which LaporanSafariV to update.
     */
    where: LaporanSafariVWhereUniqueInput
  }

  /**
   * LaporanSafariV updateMany
   */
  export type LaporanSafariVUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LaporanSafariVS.
     */
    data: XOR<LaporanSafariVUpdateManyMutationInput, LaporanSafariVUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariVS to update
     */
    where?: LaporanSafariVWhereInput
    /**
     * Limit how many LaporanSafariVS to update.
     */
    limit?: number
  }

  /**
   * LaporanSafariV updateManyAndReturn
   */
  export type LaporanSafariVUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * The data used to update LaporanSafariVS.
     */
    data: XOR<LaporanSafariVUpdateManyMutationInput, LaporanSafariVUncheckedUpdateManyInput>
    /**
     * Filter which LaporanSafariVS to update
     */
    where?: LaporanSafariVWhereInput
    /**
     * Limit how many LaporanSafariVS to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * LaporanSafariV upsert
   */
  export type LaporanSafariVUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * The filter to search for the LaporanSafariV to update in case it exists.
     */
    where: LaporanSafariVWhereUniqueInput
    /**
     * In case the LaporanSafariV found by the `where` argument doesn't exist, create a new LaporanSafariV with this data.
     */
    create: XOR<LaporanSafariVCreateInput, LaporanSafariVUncheckedCreateInput>
    /**
     * In case the LaporanSafariV was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LaporanSafariVUpdateInput, LaporanSafariVUncheckedUpdateInput>
  }

  /**
   * LaporanSafariV delete
   */
  export type LaporanSafariVDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
    /**
     * Filter which LaporanSafariV to delete.
     */
    where: LaporanSafariVWhereUniqueInput
  }

  /**
   * LaporanSafariV deleteMany
   */
  export type LaporanSafariVDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LaporanSafariVS to delete
     */
    where?: LaporanSafariVWhereInput
    /**
     * Limit how many LaporanSafariVS to delete.
     */
    limit?: number
  }

  /**
   * LaporanSafariV without action
   */
  export type LaporanSafariVDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LaporanSafariV
     */
    select?: LaporanSafariVSelect<ExtArgs> | null
    /**
     * Omit specific fields from the LaporanSafariV
     */
    omit?: LaporanSafariVOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: LaporanSafariVInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ModulSistemScalarFieldEnum: {
    id: 'id',
    kode: 'kode',
    nama: 'nama',
    parentId: 'parentId',
    urutan: 'urutan',
    route: 'route',
    iconKey: 'iconKey',
    deskripsi: 'deskripsi',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ModulSistemScalarFieldEnum = (typeof ModulSistemScalarFieldEnum)[keyof typeof ModulSistemScalarFieldEnum]


  export const PanitiaSafariDaerahScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    kodeIndeks: 'kodeIndeks',
    tingkat: 'tingkat',
    parentId: 'parentId',
    akunId: 'akunId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PanitiaSafariDaerahScalarFieldEnum = (typeof PanitiaSafariDaerahScalarFieldEnum)[keyof typeof PanitiaSafariDaerahScalarFieldEnum]


  export const BasecampScalarFieldEnum: {
    id: 'id',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    nama: 'nama',
    alamat: 'alamat',
    provinsi: 'provinsi',
    kabupaten: 'kabupaten',
    kecamatan: 'kecamatan',
    dusun: 'dusun',
    kapasitas: 'kapasitas',
    penanggungJawab: 'penanggungJawab',
    noHp: 'noHp',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BasecampScalarFieldEnum = (typeof BasecampScalarFieldEnum)[keyof typeof BasecampScalarFieldEnum]


  export const DelegasiSafariRamadanScalarFieldEnum: {
    id: 'id',
    namaDelegasi: 'namaDelegasi',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    titikDakwah: 'titikDakwah',
    titikMukim: 'titikMukim',
    namaMediator: 'namaMediator',
    asalDaerah: 'asalDaerah',
    jenisPondok: 'jenisPondok',
    himpunanPelajar: 'himpunanPelajar',
    unitPondok: 'unitPondok',
    kamar: 'kamar',
    dusun: 'dusun',
    rtRw: 'rtRw',
    desa: 'desa',
    kecamatan: 'kecamatan',
    kabupatenKota: 'kabupatenKota',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DelegasiSafariRamadanScalarFieldEnum = (typeof DelegasiSafariRamadanScalarFieldEnum)[keyof typeof DelegasiSafariRamadanScalarFieldEnum]


  export const AkunScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    email: 'email',
    jenisAkun: 'jenisAkun',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AkunScalarFieldEnum = (typeof AkunScalarFieldEnum)[keyof typeof AkunScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    action: 'action',
    actorEmail: 'actorEmail',
    entity: 'entity',
    entityId: 'entityId',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const JurnalHarianSafariRamadanScalarFieldEnum: {
    id: 'id',
    delegasiId: 'delegasiId',
    tanggal: 'tanggal',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    kultumDilaksanakan: 'kultumDilaksanakan',
    kultumIsi: 'kultumIsi',
    kultumJumlahJamaah: 'kultumJumlahJamaah',
    kultumCatatan: 'kultumCatatan',
    muasyarohDilaksanakan: 'muasyarohDilaksanakan',
    muasyarohCatatan: 'muasyarohCatatan',
    imamSubuh: 'imamSubuh',
    imamDzuhur: 'imamDzuhur',
    imamAshar: 'imamAshar',
    imamMaghrib: 'imamMaghrib',
    imamIsya: 'imamIsya',
    imamTarawihDilaksanakan: 'imamTarawihDilaksanakan',
    mengajarTpqDilaksanakan: 'mengajarTpqDilaksanakan',
    jumlahSantriTpq: 'jumlahSantriTpq',
    pelajaranTpq: 'pelajaranTpq',
    ngajiKupingDilaksanakan: 'ngajiKupingDilaksanakan',
    ngajiKupingMateri: 'ngajiKupingMateri',
    kuliahSubuhDilaksanakan: 'kuliahSubuhDilaksanakan',
    kulsubIsi: 'kulsubIsi',
    kulsubJumlahJamaah: 'kulsubJumlahJamaah',
    kulsubCatatan: 'kulsubCatatan',
    ziarahMakamDilaksanakan: 'ziarahMakamDilaksanakan',
    ziarahCatatan: 'ziarahCatatan',
    baktiSosialDilaksanakan: 'baktiSosialDilaksanakan',
    baktiSosialCatatan: 'baktiSosialCatatan',
    kegiatanPositifLain: 'kegiatanPositifLain',
    adaKendala: 'adaKendala',
    kendalaCatatan: 'kendalaCatatan',
    catatanUmum: 'catatanUmum'
  };

  export type JurnalHarianSafariRamadanScalarFieldEnum = (typeof JurnalHarianSafariRamadanScalarFieldEnum)[keyof typeof JurnalHarianSafariRamadanScalarFieldEnum]


  export const LaporanSafariIScalarFieldEnum: {
    id: 'id',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    periode: 'periode',
    status: 'status',
    jumlahDelegasiWajib: 'jumlahDelegasiWajib',
    jumlahDelegasiNonWajib: 'jumlahDelegasiNonWajib',
    jumlahDelegasiQodlo: 'jumlahDelegasiQodlo',
    teknisPemberangkatan: 'teknisPemberangkatan',
    lokasiSafariDakwah: 'lokasiSafariDakwah',
    titikDakwah: 'titikDakwah',
    titikMukim: 'titikMukim',
    mckDanFasilitas: 'mckDanFasilitas',
    catatanPenerimaan: 'catatanPenerimaan',
    createdById: 'createdById',
    unitId: 'unitId',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LaporanSafariIScalarFieldEnum = (typeof LaporanSafariIScalarFieldEnum)[keyof typeof LaporanSafariIScalarFieldEnum]


  export const LaporanSafariIIScalarFieldEnum: {
    id: 'id',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    periode: 'periode',
    status: 'status',
    cekKegiatanDelegasi: 'cekKegiatanDelegasi',
    konsumsi: 'konsumsi',
    kondisiEkonomiMasyarakat: 'kondisiEkonomiMasyarakat',
    sikapPerhatianPcPwHimasal: 'sikapPerhatianPcPwHimasal',
    cekDataDelegasiDanMediator: 'cekDataDelegasiDanMediator',
    sowanTokohMasyarakat: 'sowanTokohMasyarakat',
    catatanPenerimaan: 'catatanPenerimaan',
    createdById: 'createdById',
    unitId: 'unitId',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LaporanSafariIIScalarFieldEnum = (typeof LaporanSafariIIScalarFieldEnum)[keyof typeof LaporanSafariIIScalarFieldEnum]


  export const LaporanSafariIIIScalarFieldEnum: {
    id: 'id',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    periode: 'periode',
    status: 'status',
    tingkatKeagamaanMasyarakat: 'tingkatKeagamaanMasyarakat',
    teknisPemantauanPcPwBsr: 'teknisPemantauanPcPwBsr',
    partisipasiMasyarakat: 'partisipasiMasyarakat',
    perkembanganKegiatanDelegasi: 'perkembanganKegiatanDelegasi',
    muasyarahDanAnjangsana: 'muasyarahDanAnjangsana',
    catatanPenerimaan: 'catatanPenerimaan',
    createdById: 'createdById',
    unitId: 'unitId',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LaporanSafariIIIScalarFieldEnum = (typeof LaporanSafariIIIScalarFieldEnum)[keyof typeof LaporanSafariIIIScalarFieldEnum]


  export const LaporanSafariIVScalarFieldEnum: {
    id: 'id',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    periode: 'periode',
    status: 'status',
    laporanHasilSidak: 'laporanHasilSidak',
    tanggapanMasyarakat: 'tanggapanMasyarakat',
    tingkatDayaSerapMateri: 'tingkatDayaSerapMateri',
    perkembanganProgramPanitia: 'perkembanganProgramPanitia',
    perkembanganMuasyarah: 'perkembanganMuasyarah',
    catatanPenerimaan: 'catatanPenerimaan',
    createdById: 'createdById',
    unitId: 'unitId',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LaporanSafariIVScalarFieldEnum = (typeof LaporanSafariIVScalarFieldEnum)[keyof typeof LaporanSafariIVScalarFieldEnum]


  export const LaporanSafariVScalarFieldEnum: {
    id: 'id',
    panitiaSafariDaerahId: 'panitiaSafariDaerahId',
    periode: 'periode',
    status: 'status',
    teknisPenutupanDanPemulangan: 'teknisPenutupanDanPemulangan',
    validasiDataDelegasi: 'validasiDataDelegasi',
    masukanDariMasyarakat: 'masukanDariMasyarakat',
    tindakLanjut: 'tindakLanjut',
    catatanPenerimaan: 'catatanPenerimaan',
    createdById: 'createdById',
    unitId: 'unitId',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type LaporanSafariVScalarFieldEnum = (typeof LaporanSafariVScalarFieldEnum)[keyof typeof LaporanSafariVScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'TingkatKepengurusan'
   */
  export type EnumTingkatKepengurusanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TingkatKepengurusan'>
    


  /**
   * Reference to a field of type 'TingkatKepengurusan[]'
   */
  export type ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TingkatKepengurusan[]'>
    


  /**
   * Reference to a field of type 'StatusBasecamp'
   */
  export type EnumStatusBasecampFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusBasecamp'>
    


  /**
   * Reference to a field of type 'StatusBasecamp[]'
   */
  export type ListEnumStatusBasecampFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusBasecamp[]'>
    


  /**
   * Reference to a field of type 'JenisPondok'
   */
  export type EnumJenisPondokFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JenisPondok'>
    


  /**
   * Reference to a field of type 'JenisPondok[]'
   */
  export type ListEnumJenisPondokFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JenisPondok[]'>
    


  /**
   * Reference to a field of type 'JenisAkun'
   */
  export type EnumJenisAkunFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JenisAkun'>
    


  /**
   * Reference to a field of type 'JenisAkun[]'
   */
  export type ListEnumJenisAkunFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JenisAkun[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'StatusLaporanSafari'
   */
  export type EnumStatusLaporanSafariFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusLaporanSafari'>
    


  /**
   * Reference to a field of type 'StatusLaporanSafari[]'
   */
  export type ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusLaporanSafari[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ModulSistemWhereInput = {
    AND?: ModulSistemWhereInput | ModulSistemWhereInput[]
    OR?: ModulSistemWhereInput[]
    NOT?: ModulSistemWhereInput | ModulSistemWhereInput[]
    id?: StringFilter<"ModulSistem"> | string
    kode?: StringFilter<"ModulSistem"> | string
    nama?: StringFilter<"ModulSistem"> | string
    parentId?: StringNullableFilter<"ModulSistem"> | string | null
    urutan?: IntFilter<"ModulSistem"> | number
    route?: StringNullableFilter<"ModulSistem"> | string | null
    iconKey?: StringNullableFilter<"ModulSistem"> | string | null
    deskripsi?: StringNullableFilter<"ModulSistem"> | string | null
    isActive?: BoolFilter<"ModulSistem"> | boolean
    createdAt?: DateTimeFilter<"ModulSistem"> | Date | string
    updatedAt?: DateTimeFilter<"ModulSistem"> | Date | string
    parent?: XOR<ModulSistemNullableScalarRelationFilter, ModulSistemWhereInput> | null
    children?: ModulSistemListRelationFilter
  }

  export type ModulSistemOrderByWithRelationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    parentId?: SortOrderInput | SortOrder
    urutan?: SortOrder
    route?: SortOrderInput | SortOrder
    iconKey?: SortOrderInput | SortOrder
    deskripsi?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    parent?: ModulSistemOrderByWithRelationInput
    children?: ModulSistemOrderByRelationAggregateInput
  }

  export type ModulSistemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    kode?: string
    AND?: ModulSistemWhereInput | ModulSistemWhereInput[]
    OR?: ModulSistemWhereInput[]
    NOT?: ModulSistemWhereInput | ModulSistemWhereInput[]
    nama?: StringFilter<"ModulSistem"> | string
    parentId?: StringNullableFilter<"ModulSistem"> | string | null
    urutan?: IntFilter<"ModulSistem"> | number
    route?: StringNullableFilter<"ModulSistem"> | string | null
    iconKey?: StringNullableFilter<"ModulSistem"> | string | null
    deskripsi?: StringNullableFilter<"ModulSistem"> | string | null
    isActive?: BoolFilter<"ModulSistem"> | boolean
    createdAt?: DateTimeFilter<"ModulSistem"> | Date | string
    updatedAt?: DateTimeFilter<"ModulSistem"> | Date | string
    parent?: XOR<ModulSistemNullableScalarRelationFilter, ModulSistemWhereInput> | null
    children?: ModulSistemListRelationFilter
  }, "id" | "kode">

  export type ModulSistemOrderByWithAggregationInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    parentId?: SortOrderInput | SortOrder
    urutan?: SortOrder
    route?: SortOrderInput | SortOrder
    iconKey?: SortOrderInput | SortOrder
    deskripsi?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ModulSistemCountOrderByAggregateInput
    _avg?: ModulSistemAvgOrderByAggregateInput
    _max?: ModulSistemMaxOrderByAggregateInput
    _min?: ModulSistemMinOrderByAggregateInput
    _sum?: ModulSistemSumOrderByAggregateInput
  }

  export type ModulSistemScalarWhereWithAggregatesInput = {
    AND?: ModulSistemScalarWhereWithAggregatesInput | ModulSistemScalarWhereWithAggregatesInput[]
    OR?: ModulSistemScalarWhereWithAggregatesInput[]
    NOT?: ModulSistemScalarWhereWithAggregatesInput | ModulSistemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ModulSistem"> | string
    kode?: StringWithAggregatesFilter<"ModulSistem"> | string
    nama?: StringWithAggregatesFilter<"ModulSistem"> | string
    parentId?: StringNullableWithAggregatesFilter<"ModulSistem"> | string | null
    urutan?: IntWithAggregatesFilter<"ModulSistem"> | number
    route?: StringNullableWithAggregatesFilter<"ModulSistem"> | string | null
    iconKey?: StringNullableWithAggregatesFilter<"ModulSistem"> | string | null
    deskripsi?: StringNullableWithAggregatesFilter<"ModulSistem"> | string | null
    isActive?: BoolWithAggregatesFilter<"ModulSistem"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"ModulSistem"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ModulSistem"> | Date | string
  }

  export type PanitiaSafariDaerahWhereInput = {
    AND?: PanitiaSafariDaerahWhereInput | PanitiaSafariDaerahWhereInput[]
    OR?: PanitiaSafariDaerahWhereInput[]
    NOT?: PanitiaSafariDaerahWhereInput | PanitiaSafariDaerahWhereInput[]
    id?: StringFilter<"PanitiaSafariDaerah"> | string
    nama?: StringFilter<"PanitiaSafariDaerah"> | string
    kodeIndeks?: StringFilter<"PanitiaSafariDaerah"> | string
    tingkat?: EnumTingkatKepengurusanFilter<"PanitiaSafariDaerah"> | $Enums.TingkatKepengurusan
    parentId?: StringNullableFilter<"PanitiaSafariDaerah"> | string | null
    akunId?: StringNullableFilter<"PanitiaSafariDaerah"> | string | null
    createdAt?: DateTimeFilter<"PanitiaSafariDaerah"> | Date | string
    updatedAt?: DateTimeFilter<"PanitiaSafariDaerah"> | Date | string
    parent?: XOR<PanitiaSafariDaerahNullableScalarRelationFilter, PanitiaSafariDaerahWhereInput> | null
    children?: PanitiaSafariDaerahListRelationFilter
    delegasi?: DelegasiSafariRamadanListRelationFilter
    laporanI?: LaporanSafariIListRelationFilter
    laporanII?: LaporanSafariIIListRelationFilter
    laporanIII?: LaporanSafariIIIListRelationFilter
    laporanIV?: LaporanSafariIVListRelationFilter
    laporanV?: LaporanSafariVListRelationFilter
    akun?: AkunListRelationFilter
    basecamp?: BasecampListRelationFilter
  }

  export type PanitiaSafariDaerahOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    kodeIndeks?: SortOrder
    tingkat?: SortOrder
    parentId?: SortOrderInput | SortOrder
    akunId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    parent?: PanitiaSafariDaerahOrderByWithRelationInput
    children?: PanitiaSafariDaerahOrderByRelationAggregateInput
    delegasi?: DelegasiSafariRamadanOrderByRelationAggregateInput
    laporanI?: LaporanSafariIOrderByRelationAggregateInput
    laporanII?: LaporanSafariIIOrderByRelationAggregateInput
    laporanIII?: LaporanSafariIIIOrderByRelationAggregateInput
    laporanIV?: LaporanSafariIVOrderByRelationAggregateInput
    laporanV?: LaporanSafariVOrderByRelationAggregateInput
    akun?: AkunOrderByRelationAggregateInput
    basecamp?: BasecampOrderByRelationAggregateInput
  }

  export type PanitiaSafariDaerahWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    kodeIndeks?: string
    AND?: PanitiaSafariDaerahWhereInput | PanitiaSafariDaerahWhereInput[]
    OR?: PanitiaSafariDaerahWhereInput[]
    NOT?: PanitiaSafariDaerahWhereInput | PanitiaSafariDaerahWhereInput[]
    nama?: StringFilter<"PanitiaSafariDaerah"> | string
    tingkat?: EnumTingkatKepengurusanFilter<"PanitiaSafariDaerah"> | $Enums.TingkatKepengurusan
    parentId?: StringNullableFilter<"PanitiaSafariDaerah"> | string | null
    akunId?: StringNullableFilter<"PanitiaSafariDaerah"> | string | null
    createdAt?: DateTimeFilter<"PanitiaSafariDaerah"> | Date | string
    updatedAt?: DateTimeFilter<"PanitiaSafariDaerah"> | Date | string
    parent?: XOR<PanitiaSafariDaerahNullableScalarRelationFilter, PanitiaSafariDaerahWhereInput> | null
    children?: PanitiaSafariDaerahListRelationFilter
    delegasi?: DelegasiSafariRamadanListRelationFilter
    laporanI?: LaporanSafariIListRelationFilter
    laporanII?: LaporanSafariIIListRelationFilter
    laporanIII?: LaporanSafariIIIListRelationFilter
    laporanIV?: LaporanSafariIVListRelationFilter
    laporanV?: LaporanSafariVListRelationFilter
    akun?: AkunListRelationFilter
    basecamp?: BasecampListRelationFilter
  }, "id" | "kodeIndeks">

  export type PanitiaSafariDaerahOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    kodeIndeks?: SortOrder
    tingkat?: SortOrder
    parentId?: SortOrderInput | SortOrder
    akunId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PanitiaSafariDaerahCountOrderByAggregateInput
    _max?: PanitiaSafariDaerahMaxOrderByAggregateInput
    _min?: PanitiaSafariDaerahMinOrderByAggregateInput
  }

  export type PanitiaSafariDaerahScalarWhereWithAggregatesInput = {
    AND?: PanitiaSafariDaerahScalarWhereWithAggregatesInput | PanitiaSafariDaerahScalarWhereWithAggregatesInput[]
    OR?: PanitiaSafariDaerahScalarWhereWithAggregatesInput[]
    NOT?: PanitiaSafariDaerahScalarWhereWithAggregatesInput | PanitiaSafariDaerahScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PanitiaSafariDaerah"> | string
    nama?: StringWithAggregatesFilter<"PanitiaSafariDaerah"> | string
    kodeIndeks?: StringWithAggregatesFilter<"PanitiaSafariDaerah"> | string
    tingkat?: EnumTingkatKepengurusanWithAggregatesFilter<"PanitiaSafariDaerah"> | $Enums.TingkatKepengurusan
    parentId?: StringNullableWithAggregatesFilter<"PanitiaSafariDaerah"> | string | null
    akunId?: StringNullableWithAggregatesFilter<"PanitiaSafariDaerah"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PanitiaSafariDaerah"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PanitiaSafariDaerah"> | Date | string
  }

  export type BasecampWhereInput = {
    AND?: BasecampWhereInput | BasecampWhereInput[]
    OR?: BasecampWhereInput[]
    NOT?: BasecampWhereInput | BasecampWhereInput[]
    id?: StringFilter<"Basecamp"> | string
    panitiaSafariDaerahId?: StringFilter<"Basecamp"> | string
    nama?: StringFilter<"Basecamp"> | string
    alamat?: StringFilter<"Basecamp"> | string
    provinsi?: StringFilter<"Basecamp"> | string
    kabupaten?: StringFilter<"Basecamp"> | string
    kecamatan?: StringFilter<"Basecamp"> | string
    dusun?: StringNullableFilter<"Basecamp"> | string | null
    kapasitas?: IntFilter<"Basecamp"> | number
    penanggungJawab?: StringNullableFilter<"Basecamp"> | string | null
    noHp?: StringNullableFilter<"Basecamp"> | string | null
    status?: EnumStatusBasecampFilter<"Basecamp"> | $Enums.StatusBasecamp
    createdAt?: DateTimeFilter<"Basecamp"> | Date | string
    updatedAt?: DateTimeFilter<"Basecamp"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type BasecampOrderByWithRelationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    nama?: SortOrder
    alamat?: SortOrder
    provinsi?: SortOrder
    kabupaten?: SortOrder
    kecamatan?: SortOrder
    dusun?: SortOrderInput | SortOrder
    kapasitas?: SortOrder
    penanggungJawab?: SortOrderInput | SortOrder
    noHp?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type BasecampWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BasecampWhereInput | BasecampWhereInput[]
    OR?: BasecampWhereInput[]
    NOT?: BasecampWhereInput | BasecampWhereInput[]
    panitiaSafariDaerahId?: StringFilter<"Basecamp"> | string
    nama?: StringFilter<"Basecamp"> | string
    alamat?: StringFilter<"Basecamp"> | string
    provinsi?: StringFilter<"Basecamp"> | string
    kabupaten?: StringFilter<"Basecamp"> | string
    kecamatan?: StringFilter<"Basecamp"> | string
    dusun?: StringNullableFilter<"Basecamp"> | string | null
    kapasitas?: IntFilter<"Basecamp"> | number
    penanggungJawab?: StringNullableFilter<"Basecamp"> | string | null
    noHp?: StringNullableFilter<"Basecamp"> | string | null
    status?: EnumStatusBasecampFilter<"Basecamp"> | $Enums.StatusBasecamp
    createdAt?: DateTimeFilter<"Basecamp"> | Date | string
    updatedAt?: DateTimeFilter<"Basecamp"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id">

  export type BasecampOrderByWithAggregationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    nama?: SortOrder
    alamat?: SortOrder
    provinsi?: SortOrder
    kabupaten?: SortOrder
    kecamatan?: SortOrder
    dusun?: SortOrderInput | SortOrder
    kapasitas?: SortOrder
    penanggungJawab?: SortOrderInput | SortOrder
    noHp?: SortOrderInput | SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BasecampCountOrderByAggregateInput
    _avg?: BasecampAvgOrderByAggregateInput
    _max?: BasecampMaxOrderByAggregateInput
    _min?: BasecampMinOrderByAggregateInput
    _sum?: BasecampSumOrderByAggregateInput
  }

  export type BasecampScalarWhereWithAggregatesInput = {
    AND?: BasecampScalarWhereWithAggregatesInput | BasecampScalarWhereWithAggregatesInput[]
    OR?: BasecampScalarWhereWithAggregatesInput[]
    NOT?: BasecampScalarWhereWithAggregatesInput | BasecampScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Basecamp"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"Basecamp"> | string
    nama?: StringWithAggregatesFilter<"Basecamp"> | string
    alamat?: StringWithAggregatesFilter<"Basecamp"> | string
    provinsi?: StringWithAggregatesFilter<"Basecamp"> | string
    kabupaten?: StringWithAggregatesFilter<"Basecamp"> | string
    kecamatan?: StringWithAggregatesFilter<"Basecamp"> | string
    dusun?: StringNullableWithAggregatesFilter<"Basecamp"> | string | null
    kapasitas?: IntWithAggregatesFilter<"Basecamp"> | number
    penanggungJawab?: StringNullableWithAggregatesFilter<"Basecamp"> | string | null
    noHp?: StringNullableWithAggregatesFilter<"Basecamp"> | string | null
    status?: EnumStatusBasecampWithAggregatesFilter<"Basecamp"> | $Enums.StatusBasecamp
    createdAt?: DateTimeWithAggregatesFilter<"Basecamp"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Basecamp"> | Date | string
  }

  export type DelegasiSafariRamadanWhereInput = {
    AND?: DelegasiSafariRamadanWhereInput | DelegasiSafariRamadanWhereInput[]
    OR?: DelegasiSafariRamadanWhereInput[]
    NOT?: DelegasiSafariRamadanWhereInput | DelegasiSafariRamadanWhereInput[]
    id?: StringFilter<"DelegasiSafariRamadan"> | string
    namaDelegasi?: StringFilter<"DelegasiSafariRamadan"> | string
    panitiaSafariDaerahId?: StringFilter<"DelegasiSafariRamadan"> | string
    titikDakwah?: StringFilter<"DelegasiSafariRamadan"> | string
    titikMukim?: StringFilter<"DelegasiSafariRamadan"> | string
    namaMediator?: StringFilter<"DelegasiSafariRamadan"> | string
    asalDaerah?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    jenisPondok?: EnumJenisPondokNullableFilter<"DelegasiSafariRamadan"> | $Enums.JenisPondok | null
    himpunanPelajar?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    unitPondok?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kamar?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    dusun?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    rtRw?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    desa?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kecamatan?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kabupatenKota?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    createdAt?: DateTimeFilter<"DelegasiSafariRamadan"> | Date | string
    updatedAt?: DateTimeFilter<"DelegasiSafariRamadan"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type DelegasiSafariRamadanOrderByWithRelationInput = {
    id?: SortOrder
    namaDelegasi?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    namaMediator?: SortOrder
    asalDaerah?: SortOrderInput | SortOrder
    jenisPondok?: SortOrderInput | SortOrder
    himpunanPelajar?: SortOrderInput | SortOrder
    unitPondok?: SortOrderInput | SortOrder
    kamar?: SortOrderInput | SortOrder
    dusun?: SortOrderInput | SortOrder
    rtRw?: SortOrderInput | SortOrder
    desa?: SortOrderInput | SortOrder
    kecamatan?: SortOrderInput | SortOrder
    kabupatenKota?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type DelegasiSafariRamadanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DelegasiSafariRamadanWhereInput | DelegasiSafariRamadanWhereInput[]
    OR?: DelegasiSafariRamadanWhereInput[]
    NOT?: DelegasiSafariRamadanWhereInput | DelegasiSafariRamadanWhereInput[]
    namaDelegasi?: StringFilter<"DelegasiSafariRamadan"> | string
    panitiaSafariDaerahId?: StringFilter<"DelegasiSafariRamadan"> | string
    titikDakwah?: StringFilter<"DelegasiSafariRamadan"> | string
    titikMukim?: StringFilter<"DelegasiSafariRamadan"> | string
    namaMediator?: StringFilter<"DelegasiSafariRamadan"> | string
    asalDaerah?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    jenisPondok?: EnumJenisPondokNullableFilter<"DelegasiSafariRamadan"> | $Enums.JenisPondok | null
    himpunanPelajar?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    unitPondok?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kamar?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    dusun?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    rtRw?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    desa?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kecamatan?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kabupatenKota?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    createdAt?: DateTimeFilter<"DelegasiSafariRamadan"> | Date | string
    updatedAt?: DateTimeFilter<"DelegasiSafariRamadan"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id">

  export type DelegasiSafariRamadanOrderByWithAggregationInput = {
    id?: SortOrder
    namaDelegasi?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    namaMediator?: SortOrder
    asalDaerah?: SortOrderInput | SortOrder
    jenisPondok?: SortOrderInput | SortOrder
    himpunanPelajar?: SortOrderInput | SortOrder
    unitPondok?: SortOrderInput | SortOrder
    kamar?: SortOrderInput | SortOrder
    dusun?: SortOrderInput | SortOrder
    rtRw?: SortOrderInput | SortOrder
    desa?: SortOrderInput | SortOrder
    kecamatan?: SortOrderInput | SortOrder
    kabupatenKota?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DelegasiSafariRamadanCountOrderByAggregateInput
    _max?: DelegasiSafariRamadanMaxOrderByAggregateInput
    _min?: DelegasiSafariRamadanMinOrderByAggregateInput
  }

  export type DelegasiSafariRamadanScalarWhereWithAggregatesInput = {
    AND?: DelegasiSafariRamadanScalarWhereWithAggregatesInput | DelegasiSafariRamadanScalarWhereWithAggregatesInput[]
    OR?: DelegasiSafariRamadanScalarWhereWithAggregatesInput[]
    NOT?: DelegasiSafariRamadanScalarWhereWithAggregatesInput | DelegasiSafariRamadanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DelegasiSafariRamadan"> | string
    namaDelegasi?: StringWithAggregatesFilter<"DelegasiSafariRamadan"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"DelegasiSafariRamadan"> | string
    titikDakwah?: StringWithAggregatesFilter<"DelegasiSafariRamadan"> | string
    titikMukim?: StringWithAggregatesFilter<"DelegasiSafariRamadan"> | string
    namaMediator?: StringWithAggregatesFilter<"DelegasiSafariRamadan"> | string
    asalDaerah?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    jenisPondok?: EnumJenisPondokNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | $Enums.JenisPondok | null
    himpunanPelajar?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    unitPondok?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    kamar?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    dusun?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    rtRw?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    desa?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    kecamatan?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    kabupatenKota?: StringNullableWithAggregatesFilter<"DelegasiSafariRamadan"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DelegasiSafariRamadan"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DelegasiSafariRamadan"> | Date | string
  }

  export type AkunWhereInput = {
    AND?: AkunWhereInput | AkunWhereInput[]
    OR?: AkunWhereInput[]
    NOT?: AkunWhereInput | AkunWhereInput[]
    id?: StringFilter<"Akun"> | string
    nama?: StringFilter<"Akun"> | string
    email?: StringFilter<"Akun"> | string
    jenisAkun?: EnumJenisAkunFilter<"Akun"> | $Enums.JenisAkun
    panitiaSafariDaerahId?: StringNullableFilter<"Akun"> | string | null
    createdAt?: DateTimeFilter<"Akun"> | Date | string
    updatedAt?: DateTimeFilter<"Akun"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahNullableScalarRelationFilter, PanitiaSafariDaerahWhereInput> | null
  }

  export type AkunOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    jenisAkun?: SortOrder
    panitiaSafariDaerahId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type AkunWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: AkunWhereInput | AkunWhereInput[]
    OR?: AkunWhereInput[]
    NOT?: AkunWhereInput | AkunWhereInput[]
    nama?: StringFilter<"Akun"> | string
    jenisAkun?: EnumJenisAkunFilter<"Akun"> | $Enums.JenisAkun
    panitiaSafariDaerahId?: StringNullableFilter<"Akun"> | string | null
    createdAt?: DateTimeFilter<"Akun"> | Date | string
    updatedAt?: DateTimeFilter<"Akun"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahNullableScalarRelationFilter, PanitiaSafariDaerahWhereInput> | null
  }, "id" | "email">

  export type AkunOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    jenisAkun?: SortOrder
    panitiaSafariDaerahId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AkunCountOrderByAggregateInput
    _max?: AkunMaxOrderByAggregateInput
    _min?: AkunMinOrderByAggregateInput
  }

  export type AkunScalarWhereWithAggregatesInput = {
    AND?: AkunScalarWhereWithAggregatesInput | AkunScalarWhereWithAggregatesInput[]
    OR?: AkunScalarWhereWithAggregatesInput[]
    NOT?: AkunScalarWhereWithAggregatesInput | AkunScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Akun"> | string
    nama?: StringWithAggregatesFilter<"Akun"> | string
    email?: StringWithAggregatesFilter<"Akun"> | string
    jenisAkun?: EnumJenisAkunWithAggregatesFilter<"Akun"> | $Enums.JenisAkun
    panitiaSafariDaerahId?: StringNullableWithAggregatesFilter<"Akun"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Akun"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Akun"> | Date | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    action?: StringFilter<"AuditLog"> | string
    actorEmail?: StringFilter<"AuditLog"> | string
    entity?: StringFilter<"AuditLog"> | string
    entityId?: StringFilter<"AuditLog"> | string
    metadata?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    action?: SortOrder
    actorEmail?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    action?: StringFilter<"AuditLog"> | string
    actorEmail?: StringFilter<"AuditLog"> | string
    entity?: StringFilter<"AuditLog"> | string
    entityId?: StringFilter<"AuditLog"> | string
    metadata?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    action?: SortOrder
    actorEmail?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditLog"> | string
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    actorEmail?: StringWithAggregatesFilter<"AuditLog"> | string
    entity?: StringWithAggregatesFilter<"AuditLog"> | string
    entityId?: StringWithAggregatesFilter<"AuditLog"> | string
    metadata?: JsonNullableWithAggregatesFilter<"AuditLog">
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type JurnalHarianSafariRamadanWhereInput = {
    AND?: JurnalHarianSafariRamadanWhereInput | JurnalHarianSafariRamadanWhereInput[]
    OR?: JurnalHarianSafariRamadanWhereInput[]
    NOT?: JurnalHarianSafariRamadanWhereInput | JurnalHarianSafariRamadanWhereInput[]
    id?: StringFilter<"JurnalHarianSafariRamadan"> | string
    delegasiId?: StringFilter<"JurnalHarianSafariRamadan"> | string
    tanggal?: DateTimeFilter<"JurnalHarianSafariRamadan"> | Date | string
    createdAt?: DateTimeFilter<"JurnalHarianSafariRamadan"> | Date | string
    updatedAt?: DateTimeFilter<"JurnalHarianSafariRamadan"> | Date | string
    kultumDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    kultumIsi?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kultumJumlahJamaah?: IntNullableFilter<"JurnalHarianSafariRamadan"> | number | null
    kultumCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    muasyarohDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    muasyarohCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    imamSubuh?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamDzuhur?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamAshar?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamMaghrib?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamIsya?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamTarawihDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    mengajarTpqDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    jumlahSantriTpq?: IntNullableFilter<"JurnalHarianSafariRamadan"> | number | null
    pelajaranTpq?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    ngajiKupingDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    ngajiKupingMateri?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kuliahSubuhDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    kulsubIsi?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kulsubJumlahJamaah?: IntNullableFilter<"JurnalHarianSafariRamadan"> | number | null
    kulsubCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    ziarahMakamDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    ziarahCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    baktiSosialDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    baktiSosialCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kegiatanPositifLain?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    adaKendala?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    kendalaCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    catatanUmum?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
  }

  export type JurnalHarianSafariRamadanOrderByWithRelationInput = {
    id?: SortOrder
    delegasiId?: SortOrder
    tanggal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kultumDilaksanakan?: SortOrder
    kultumIsi?: SortOrderInput | SortOrder
    kultumJumlahJamaah?: SortOrderInput | SortOrder
    kultumCatatan?: SortOrderInput | SortOrder
    muasyarohDilaksanakan?: SortOrder
    muasyarohCatatan?: SortOrderInput | SortOrder
    imamSubuh?: SortOrder
    imamDzuhur?: SortOrder
    imamAshar?: SortOrder
    imamMaghrib?: SortOrder
    imamIsya?: SortOrder
    imamTarawihDilaksanakan?: SortOrder
    mengajarTpqDilaksanakan?: SortOrder
    jumlahSantriTpq?: SortOrderInput | SortOrder
    pelajaranTpq?: SortOrderInput | SortOrder
    ngajiKupingDilaksanakan?: SortOrder
    ngajiKupingMateri?: SortOrderInput | SortOrder
    kuliahSubuhDilaksanakan?: SortOrder
    kulsubIsi?: SortOrderInput | SortOrder
    kulsubJumlahJamaah?: SortOrderInput | SortOrder
    kulsubCatatan?: SortOrderInput | SortOrder
    ziarahMakamDilaksanakan?: SortOrder
    ziarahCatatan?: SortOrderInput | SortOrder
    baktiSosialDilaksanakan?: SortOrder
    baktiSosialCatatan?: SortOrderInput | SortOrder
    kegiatanPositifLain?: SortOrderInput | SortOrder
    adaKendala?: SortOrder
    kendalaCatatan?: SortOrderInput | SortOrder
    catatanUmum?: SortOrderInput | SortOrder
  }

  export type JurnalHarianSafariRamadanWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    delegasiId_tanggal?: JurnalHarianSafariRamadanDelegasiIdTanggalCompoundUniqueInput
    AND?: JurnalHarianSafariRamadanWhereInput | JurnalHarianSafariRamadanWhereInput[]
    OR?: JurnalHarianSafariRamadanWhereInput[]
    NOT?: JurnalHarianSafariRamadanWhereInput | JurnalHarianSafariRamadanWhereInput[]
    delegasiId?: StringFilter<"JurnalHarianSafariRamadan"> | string
    tanggal?: DateTimeFilter<"JurnalHarianSafariRamadan"> | Date | string
    createdAt?: DateTimeFilter<"JurnalHarianSafariRamadan"> | Date | string
    updatedAt?: DateTimeFilter<"JurnalHarianSafariRamadan"> | Date | string
    kultumDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    kultumIsi?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kultumJumlahJamaah?: IntNullableFilter<"JurnalHarianSafariRamadan"> | number | null
    kultumCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    muasyarohDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    muasyarohCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    imamSubuh?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamDzuhur?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamAshar?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamMaghrib?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamIsya?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    imamTarawihDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    mengajarTpqDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    jumlahSantriTpq?: IntNullableFilter<"JurnalHarianSafariRamadan"> | number | null
    pelajaranTpq?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    ngajiKupingDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    ngajiKupingMateri?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kuliahSubuhDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    kulsubIsi?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kulsubJumlahJamaah?: IntNullableFilter<"JurnalHarianSafariRamadan"> | number | null
    kulsubCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    ziarahMakamDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    ziarahCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    baktiSosialDilaksanakan?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    baktiSosialCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    kegiatanPositifLain?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    adaKendala?: BoolFilter<"JurnalHarianSafariRamadan"> | boolean
    kendalaCatatan?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
    catatanUmum?: StringNullableFilter<"JurnalHarianSafariRamadan"> | string | null
  }, "id" | "delegasiId_tanggal">

  export type JurnalHarianSafariRamadanOrderByWithAggregationInput = {
    id?: SortOrder
    delegasiId?: SortOrder
    tanggal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kultumDilaksanakan?: SortOrder
    kultumIsi?: SortOrderInput | SortOrder
    kultumJumlahJamaah?: SortOrderInput | SortOrder
    kultumCatatan?: SortOrderInput | SortOrder
    muasyarohDilaksanakan?: SortOrder
    muasyarohCatatan?: SortOrderInput | SortOrder
    imamSubuh?: SortOrder
    imamDzuhur?: SortOrder
    imamAshar?: SortOrder
    imamMaghrib?: SortOrder
    imamIsya?: SortOrder
    imamTarawihDilaksanakan?: SortOrder
    mengajarTpqDilaksanakan?: SortOrder
    jumlahSantriTpq?: SortOrderInput | SortOrder
    pelajaranTpq?: SortOrderInput | SortOrder
    ngajiKupingDilaksanakan?: SortOrder
    ngajiKupingMateri?: SortOrderInput | SortOrder
    kuliahSubuhDilaksanakan?: SortOrder
    kulsubIsi?: SortOrderInput | SortOrder
    kulsubJumlahJamaah?: SortOrderInput | SortOrder
    kulsubCatatan?: SortOrderInput | SortOrder
    ziarahMakamDilaksanakan?: SortOrder
    ziarahCatatan?: SortOrderInput | SortOrder
    baktiSosialDilaksanakan?: SortOrder
    baktiSosialCatatan?: SortOrderInput | SortOrder
    kegiatanPositifLain?: SortOrderInput | SortOrder
    adaKendala?: SortOrder
    kendalaCatatan?: SortOrderInput | SortOrder
    catatanUmum?: SortOrderInput | SortOrder
    _count?: JurnalHarianSafariRamadanCountOrderByAggregateInput
    _avg?: JurnalHarianSafariRamadanAvgOrderByAggregateInput
    _max?: JurnalHarianSafariRamadanMaxOrderByAggregateInput
    _min?: JurnalHarianSafariRamadanMinOrderByAggregateInput
    _sum?: JurnalHarianSafariRamadanSumOrderByAggregateInput
  }

  export type JurnalHarianSafariRamadanScalarWhereWithAggregatesInput = {
    AND?: JurnalHarianSafariRamadanScalarWhereWithAggregatesInput | JurnalHarianSafariRamadanScalarWhereWithAggregatesInput[]
    OR?: JurnalHarianSafariRamadanScalarWhereWithAggregatesInput[]
    NOT?: JurnalHarianSafariRamadanScalarWhereWithAggregatesInput | JurnalHarianSafariRamadanScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string
    delegasiId?: StringWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string
    tanggal?: DateTimeWithAggregatesFilter<"JurnalHarianSafariRamadan"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"JurnalHarianSafariRamadan"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"JurnalHarianSafariRamadan"> | Date | string
    kultumDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    kultumIsi?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    kultumJumlahJamaah?: IntNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | number | null
    kultumCatatan?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    muasyarohDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    muasyarohCatatan?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    imamSubuh?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    imamDzuhur?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    imamAshar?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    imamMaghrib?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    imamIsya?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    imamTarawihDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    mengajarTpqDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    jumlahSantriTpq?: IntNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | number | null
    pelajaranTpq?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    ngajiKupingDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    ngajiKupingMateri?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    kuliahSubuhDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    kulsubIsi?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    kulsubJumlahJamaah?: IntNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | number | null
    kulsubCatatan?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    ziarahMakamDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    ziarahCatatan?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    baktiSosialDilaksanakan?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    baktiSosialCatatan?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    kegiatanPositifLain?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    adaKendala?: BoolWithAggregatesFilter<"JurnalHarianSafariRamadan"> | boolean
    kendalaCatatan?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
    catatanUmum?: StringNullableWithAggregatesFilter<"JurnalHarianSafariRamadan"> | string | null
  }

  export type LaporanSafariIWhereInput = {
    AND?: LaporanSafariIWhereInput | LaporanSafariIWhereInput[]
    OR?: LaporanSafariIWhereInput[]
    NOT?: LaporanSafariIWhereInput | LaporanSafariIWhereInput[]
    id?: StringFilter<"LaporanSafariI"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariI"> | string
    periode?: StringFilter<"LaporanSafariI"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariI"> | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFilter<"LaporanSafariI"> | number
    jumlahDelegasiNonWajib?: IntFilter<"LaporanSafariI"> | number
    jumlahDelegasiQodlo?: IntFilter<"LaporanSafariI"> | number
    teknisPemberangkatan?: StringNullableFilter<"LaporanSafariI"> | string | null
    lokasiSafariDakwah?: StringNullableFilter<"LaporanSafariI"> | string | null
    titikDakwah?: StringNullableFilter<"LaporanSafariI"> | string | null
    titikMukim?: StringNullableFilter<"LaporanSafariI"> | string | null
    mckDanFasilitas?: StringNullableFilter<"LaporanSafariI"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariI"> | string | null
    createdById?: StringFilter<"LaporanSafariI"> | string
    unitId?: StringNullableFilter<"LaporanSafariI"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariI"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariI"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariI"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type LaporanSafariIOrderByWithRelationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
    teknisPemberangkatan?: SortOrderInput | SortOrder
    lokasiSafariDakwah?: SortOrderInput | SortOrder
    titikDakwah?: SortOrderInput | SortOrder
    titikMukim?: SortOrderInput | SortOrder
    mckDanFasilitas?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type LaporanSafariIWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    panitiaSafariDaerahId_periode?: LaporanSafariIPanitiaSafariDaerahIdPeriodeCompoundUniqueInput
    AND?: LaporanSafariIWhereInput | LaporanSafariIWhereInput[]
    OR?: LaporanSafariIWhereInput[]
    NOT?: LaporanSafariIWhereInput | LaporanSafariIWhereInput[]
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariI"> | string
    periode?: StringFilter<"LaporanSafariI"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariI"> | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFilter<"LaporanSafariI"> | number
    jumlahDelegasiNonWajib?: IntFilter<"LaporanSafariI"> | number
    jumlahDelegasiQodlo?: IntFilter<"LaporanSafariI"> | number
    teknisPemberangkatan?: StringNullableFilter<"LaporanSafariI"> | string | null
    lokasiSafariDakwah?: StringNullableFilter<"LaporanSafariI"> | string | null
    titikDakwah?: StringNullableFilter<"LaporanSafariI"> | string | null
    titikMukim?: StringNullableFilter<"LaporanSafariI"> | string | null
    mckDanFasilitas?: StringNullableFilter<"LaporanSafariI"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariI"> | string | null
    createdById?: StringFilter<"LaporanSafariI"> | string
    unitId?: StringNullableFilter<"LaporanSafariI"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariI"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariI"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariI"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id" | "panitiaSafariDaerahId_periode">

  export type LaporanSafariIOrderByWithAggregationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
    teknisPemberangkatan?: SortOrderInput | SortOrder
    lokasiSafariDakwah?: SortOrderInput | SortOrder
    titikDakwah?: SortOrderInput | SortOrder
    titikMukim?: SortOrderInput | SortOrder
    mckDanFasilitas?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LaporanSafariICountOrderByAggregateInput
    _avg?: LaporanSafariIAvgOrderByAggregateInput
    _max?: LaporanSafariIMaxOrderByAggregateInput
    _min?: LaporanSafariIMinOrderByAggregateInput
    _sum?: LaporanSafariISumOrderByAggregateInput
  }

  export type LaporanSafariIScalarWhereWithAggregatesInput = {
    AND?: LaporanSafariIScalarWhereWithAggregatesInput | LaporanSafariIScalarWhereWithAggregatesInput[]
    OR?: LaporanSafariIScalarWhereWithAggregatesInput[]
    NOT?: LaporanSafariIScalarWhereWithAggregatesInput | LaporanSafariIScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LaporanSafariI"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"LaporanSafariI"> | string
    periode?: StringWithAggregatesFilter<"LaporanSafariI"> | string
    status?: EnumStatusLaporanSafariWithAggregatesFilter<"LaporanSafariI"> | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntWithAggregatesFilter<"LaporanSafariI"> | number
    jumlahDelegasiNonWajib?: IntWithAggregatesFilter<"LaporanSafariI"> | number
    jumlahDelegasiQodlo?: IntWithAggregatesFilter<"LaporanSafariI"> | number
    teknisPemberangkatan?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    lokasiSafariDakwah?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    titikDakwah?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    titikMukim?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    mckDanFasilitas?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    catatanPenerimaan?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    createdById?: StringWithAggregatesFilter<"LaporanSafariI"> | string
    unitId?: StringNullableWithAggregatesFilter<"LaporanSafariI"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"LaporanSafariI"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LaporanSafariI"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LaporanSafariI"> | Date | string
  }

  export type LaporanSafariIIWhereInput = {
    AND?: LaporanSafariIIWhereInput | LaporanSafariIIWhereInput[]
    OR?: LaporanSafariIIWhereInput[]
    NOT?: LaporanSafariIIWhereInput | LaporanSafariIIWhereInput[]
    id?: StringFilter<"LaporanSafariII"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariII"> | string
    periode?: StringFilter<"LaporanSafariII"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariII"> | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: StringNullableFilter<"LaporanSafariII"> | string | null
    konsumsi?: StringNullableFilter<"LaporanSafariII"> | string | null
    kondisiEkonomiMasyarakat?: StringNullableFilter<"LaporanSafariII"> | string | null
    sikapPerhatianPcPwHimasal?: StringNullableFilter<"LaporanSafariII"> | string | null
    cekDataDelegasiDanMediator?: StringNullableFilter<"LaporanSafariII"> | string | null
    sowanTokohMasyarakat?: StringNullableFilter<"LaporanSafariII"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariII"> | string | null
    createdById?: StringFilter<"LaporanSafariII"> | string
    unitId?: StringNullableFilter<"LaporanSafariII"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariII"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariII"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariII"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type LaporanSafariIIOrderByWithRelationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    cekKegiatanDelegasi?: SortOrderInput | SortOrder
    konsumsi?: SortOrderInput | SortOrder
    kondisiEkonomiMasyarakat?: SortOrderInput | SortOrder
    sikapPerhatianPcPwHimasal?: SortOrderInput | SortOrder
    cekDataDelegasiDanMediator?: SortOrderInput | SortOrder
    sowanTokohMasyarakat?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type LaporanSafariIIWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    panitiaSafariDaerahId_periode?: LaporanSafariIIPanitiaSafariDaerahIdPeriodeCompoundUniqueInput
    AND?: LaporanSafariIIWhereInput | LaporanSafariIIWhereInput[]
    OR?: LaporanSafariIIWhereInput[]
    NOT?: LaporanSafariIIWhereInput | LaporanSafariIIWhereInput[]
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariII"> | string
    periode?: StringFilter<"LaporanSafariII"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariII"> | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: StringNullableFilter<"LaporanSafariII"> | string | null
    konsumsi?: StringNullableFilter<"LaporanSafariII"> | string | null
    kondisiEkonomiMasyarakat?: StringNullableFilter<"LaporanSafariII"> | string | null
    sikapPerhatianPcPwHimasal?: StringNullableFilter<"LaporanSafariII"> | string | null
    cekDataDelegasiDanMediator?: StringNullableFilter<"LaporanSafariII"> | string | null
    sowanTokohMasyarakat?: StringNullableFilter<"LaporanSafariII"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariII"> | string | null
    createdById?: StringFilter<"LaporanSafariII"> | string
    unitId?: StringNullableFilter<"LaporanSafariII"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariII"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariII"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariII"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id" | "panitiaSafariDaerahId_periode">

  export type LaporanSafariIIOrderByWithAggregationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    cekKegiatanDelegasi?: SortOrderInput | SortOrder
    konsumsi?: SortOrderInput | SortOrder
    kondisiEkonomiMasyarakat?: SortOrderInput | SortOrder
    sikapPerhatianPcPwHimasal?: SortOrderInput | SortOrder
    cekDataDelegasiDanMediator?: SortOrderInput | SortOrder
    sowanTokohMasyarakat?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LaporanSafariIICountOrderByAggregateInput
    _max?: LaporanSafariIIMaxOrderByAggregateInput
    _min?: LaporanSafariIIMinOrderByAggregateInput
  }

  export type LaporanSafariIIScalarWhereWithAggregatesInput = {
    AND?: LaporanSafariIIScalarWhereWithAggregatesInput | LaporanSafariIIScalarWhereWithAggregatesInput[]
    OR?: LaporanSafariIIScalarWhereWithAggregatesInput[]
    NOT?: LaporanSafariIIScalarWhereWithAggregatesInput | LaporanSafariIIScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LaporanSafariII"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"LaporanSafariII"> | string
    periode?: StringWithAggregatesFilter<"LaporanSafariII"> | string
    status?: EnumStatusLaporanSafariWithAggregatesFilter<"LaporanSafariII"> | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    konsumsi?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    kondisiEkonomiMasyarakat?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    sikapPerhatianPcPwHimasal?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    cekDataDelegasiDanMediator?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    sowanTokohMasyarakat?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    catatanPenerimaan?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    createdById?: StringWithAggregatesFilter<"LaporanSafariII"> | string
    unitId?: StringNullableWithAggregatesFilter<"LaporanSafariII"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"LaporanSafariII"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LaporanSafariII"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LaporanSafariII"> | Date | string
  }

  export type LaporanSafariIIIWhereInput = {
    AND?: LaporanSafariIIIWhereInput | LaporanSafariIIIWhereInput[]
    OR?: LaporanSafariIIIWhereInput[]
    NOT?: LaporanSafariIIIWhereInput | LaporanSafariIIIWhereInput[]
    id?: StringFilter<"LaporanSafariIII"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariIII"> | string
    periode?: StringFilter<"LaporanSafariIII"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariIII"> | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: StringNullableFilter<"LaporanSafariIII"> | string | null
    teknisPemantauanPcPwBsr?: StringNullableFilter<"LaporanSafariIII"> | string | null
    partisipasiMasyarakat?: StringNullableFilter<"LaporanSafariIII"> | string | null
    perkembanganKegiatanDelegasi?: StringNullableFilter<"LaporanSafariIII"> | string | null
    muasyarahDanAnjangsana?: StringNullableFilter<"LaporanSafariIII"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariIII"> | string | null
    createdById?: StringFilter<"LaporanSafariIII"> | string
    unitId?: StringNullableFilter<"LaporanSafariIII"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariIII"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariIII"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariIII"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type LaporanSafariIIIOrderByWithRelationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    tingkatKeagamaanMasyarakat?: SortOrderInput | SortOrder
    teknisPemantauanPcPwBsr?: SortOrderInput | SortOrder
    partisipasiMasyarakat?: SortOrderInput | SortOrder
    perkembanganKegiatanDelegasi?: SortOrderInput | SortOrder
    muasyarahDanAnjangsana?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type LaporanSafariIIIWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    panitiaSafariDaerahId_periode?: LaporanSafariIIIPanitiaSafariDaerahIdPeriodeCompoundUniqueInput
    AND?: LaporanSafariIIIWhereInput | LaporanSafariIIIWhereInput[]
    OR?: LaporanSafariIIIWhereInput[]
    NOT?: LaporanSafariIIIWhereInput | LaporanSafariIIIWhereInput[]
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariIII"> | string
    periode?: StringFilter<"LaporanSafariIII"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariIII"> | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: StringNullableFilter<"LaporanSafariIII"> | string | null
    teknisPemantauanPcPwBsr?: StringNullableFilter<"LaporanSafariIII"> | string | null
    partisipasiMasyarakat?: StringNullableFilter<"LaporanSafariIII"> | string | null
    perkembanganKegiatanDelegasi?: StringNullableFilter<"LaporanSafariIII"> | string | null
    muasyarahDanAnjangsana?: StringNullableFilter<"LaporanSafariIII"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariIII"> | string | null
    createdById?: StringFilter<"LaporanSafariIII"> | string
    unitId?: StringNullableFilter<"LaporanSafariIII"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariIII"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariIII"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariIII"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id" | "panitiaSafariDaerahId_periode">

  export type LaporanSafariIIIOrderByWithAggregationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    tingkatKeagamaanMasyarakat?: SortOrderInput | SortOrder
    teknisPemantauanPcPwBsr?: SortOrderInput | SortOrder
    partisipasiMasyarakat?: SortOrderInput | SortOrder
    perkembanganKegiatanDelegasi?: SortOrderInput | SortOrder
    muasyarahDanAnjangsana?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LaporanSafariIIICountOrderByAggregateInput
    _max?: LaporanSafariIIIMaxOrderByAggregateInput
    _min?: LaporanSafariIIIMinOrderByAggregateInput
  }

  export type LaporanSafariIIIScalarWhereWithAggregatesInput = {
    AND?: LaporanSafariIIIScalarWhereWithAggregatesInput | LaporanSafariIIIScalarWhereWithAggregatesInput[]
    OR?: LaporanSafariIIIScalarWhereWithAggregatesInput[]
    NOT?: LaporanSafariIIIScalarWhereWithAggregatesInput | LaporanSafariIIIScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LaporanSafariIII"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"LaporanSafariIII"> | string
    periode?: StringWithAggregatesFilter<"LaporanSafariIII"> | string
    status?: EnumStatusLaporanSafariWithAggregatesFilter<"LaporanSafariIII"> | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    teknisPemantauanPcPwBsr?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    partisipasiMasyarakat?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    perkembanganKegiatanDelegasi?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    muasyarahDanAnjangsana?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    catatanPenerimaan?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    createdById?: StringWithAggregatesFilter<"LaporanSafariIII"> | string
    unitId?: StringNullableWithAggregatesFilter<"LaporanSafariIII"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"LaporanSafariIII"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LaporanSafariIII"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LaporanSafariIII"> | Date | string
  }

  export type LaporanSafariIVWhereInput = {
    AND?: LaporanSafariIVWhereInput | LaporanSafariIVWhereInput[]
    OR?: LaporanSafariIVWhereInput[]
    NOT?: LaporanSafariIVWhereInput | LaporanSafariIVWhereInput[]
    id?: StringFilter<"LaporanSafariIV"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariIV"> | string
    periode?: StringFilter<"LaporanSafariIV"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariIV"> | $Enums.StatusLaporanSafari
    laporanHasilSidak?: StringNullableFilter<"LaporanSafariIV"> | string | null
    tanggapanMasyarakat?: StringNullableFilter<"LaporanSafariIV"> | string | null
    tingkatDayaSerapMateri?: StringNullableFilter<"LaporanSafariIV"> | string | null
    perkembanganProgramPanitia?: StringNullableFilter<"LaporanSafariIV"> | string | null
    perkembanganMuasyarah?: StringNullableFilter<"LaporanSafariIV"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariIV"> | string | null
    createdById?: StringFilter<"LaporanSafariIV"> | string
    unitId?: StringNullableFilter<"LaporanSafariIV"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariIV"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariIV"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariIV"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type LaporanSafariIVOrderByWithRelationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    laporanHasilSidak?: SortOrderInput | SortOrder
    tanggapanMasyarakat?: SortOrderInput | SortOrder
    tingkatDayaSerapMateri?: SortOrderInput | SortOrder
    perkembanganProgramPanitia?: SortOrderInput | SortOrder
    perkembanganMuasyarah?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type LaporanSafariIVWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    panitiaSafariDaerahId_periode?: LaporanSafariIVPanitiaSafariDaerahIdPeriodeCompoundUniqueInput
    AND?: LaporanSafariIVWhereInput | LaporanSafariIVWhereInput[]
    OR?: LaporanSafariIVWhereInput[]
    NOT?: LaporanSafariIVWhereInput | LaporanSafariIVWhereInput[]
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariIV"> | string
    periode?: StringFilter<"LaporanSafariIV"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariIV"> | $Enums.StatusLaporanSafari
    laporanHasilSidak?: StringNullableFilter<"LaporanSafariIV"> | string | null
    tanggapanMasyarakat?: StringNullableFilter<"LaporanSafariIV"> | string | null
    tingkatDayaSerapMateri?: StringNullableFilter<"LaporanSafariIV"> | string | null
    perkembanganProgramPanitia?: StringNullableFilter<"LaporanSafariIV"> | string | null
    perkembanganMuasyarah?: StringNullableFilter<"LaporanSafariIV"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariIV"> | string | null
    createdById?: StringFilter<"LaporanSafariIV"> | string
    unitId?: StringNullableFilter<"LaporanSafariIV"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariIV"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariIV"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariIV"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id" | "panitiaSafariDaerahId_periode">

  export type LaporanSafariIVOrderByWithAggregationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    laporanHasilSidak?: SortOrderInput | SortOrder
    tanggapanMasyarakat?: SortOrderInput | SortOrder
    tingkatDayaSerapMateri?: SortOrderInput | SortOrder
    perkembanganProgramPanitia?: SortOrderInput | SortOrder
    perkembanganMuasyarah?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LaporanSafariIVCountOrderByAggregateInput
    _max?: LaporanSafariIVMaxOrderByAggregateInput
    _min?: LaporanSafariIVMinOrderByAggregateInput
  }

  export type LaporanSafariIVScalarWhereWithAggregatesInput = {
    AND?: LaporanSafariIVScalarWhereWithAggregatesInput | LaporanSafariIVScalarWhereWithAggregatesInput[]
    OR?: LaporanSafariIVScalarWhereWithAggregatesInput[]
    NOT?: LaporanSafariIVScalarWhereWithAggregatesInput | LaporanSafariIVScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LaporanSafariIV"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"LaporanSafariIV"> | string
    periode?: StringWithAggregatesFilter<"LaporanSafariIV"> | string
    status?: EnumStatusLaporanSafariWithAggregatesFilter<"LaporanSafariIV"> | $Enums.StatusLaporanSafari
    laporanHasilSidak?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    tanggapanMasyarakat?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    tingkatDayaSerapMateri?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    perkembanganProgramPanitia?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    perkembanganMuasyarah?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    catatanPenerimaan?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    createdById?: StringWithAggregatesFilter<"LaporanSafariIV"> | string
    unitId?: StringNullableWithAggregatesFilter<"LaporanSafariIV"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"LaporanSafariIV"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LaporanSafariIV"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LaporanSafariIV"> | Date | string
  }

  export type LaporanSafariVWhereInput = {
    AND?: LaporanSafariVWhereInput | LaporanSafariVWhereInput[]
    OR?: LaporanSafariVWhereInput[]
    NOT?: LaporanSafariVWhereInput | LaporanSafariVWhereInput[]
    id?: StringFilter<"LaporanSafariV"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariV"> | string
    periode?: StringFilter<"LaporanSafariV"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariV"> | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: StringNullableFilter<"LaporanSafariV"> | string | null
    validasiDataDelegasi?: StringNullableFilter<"LaporanSafariV"> | string | null
    masukanDariMasyarakat?: StringNullableFilter<"LaporanSafariV"> | string | null
    tindakLanjut?: StringNullableFilter<"LaporanSafariV"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariV"> | string | null
    createdById?: StringFilter<"LaporanSafariV"> | string
    unitId?: StringNullableFilter<"LaporanSafariV"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariV"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariV"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariV"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }

  export type LaporanSafariVOrderByWithRelationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    teknisPenutupanDanPemulangan?: SortOrderInput | SortOrder
    validasiDataDelegasi?: SortOrderInput | SortOrder
    masukanDariMasyarakat?: SortOrderInput | SortOrder
    tindakLanjut?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    panitiaSafariDaerah?: PanitiaSafariDaerahOrderByWithRelationInput
  }

  export type LaporanSafariVWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    panitiaSafariDaerahId_periode?: LaporanSafariVPanitiaSafariDaerahIdPeriodeCompoundUniqueInput
    AND?: LaporanSafariVWhereInput | LaporanSafariVWhereInput[]
    OR?: LaporanSafariVWhereInput[]
    NOT?: LaporanSafariVWhereInput | LaporanSafariVWhereInput[]
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariV"> | string
    periode?: StringFilter<"LaporanSafariV"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariV"> | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: StringNullableFilter<"LaporanSafariV"> | string | null
    validasiDataDelegasi?: StringNullableFilter<"LaporanSafariV"> | string | null
    masukanDariMasyarakat?: StringNullableFilter<"LaporanSafariV"> | string | null
    tindakLanjut?: StringNullableFilter<"LaporanSafariV"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariV"> | string | null
    createdById?: StringFilter<"LaporanSafariV"> | string
    unitId?: StringNullableFilter<"LaporanSafariV"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariV"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariV"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariV"> | Date | string
    panitiaSafariDaerah?: XOR<PanitiaSafariDaerahScalarRelationFilter, PanitiaSafariDaerahWhereInput>
  }, "id" | "panitiaSafariDaerahId_periode">

  export type LaporanSafariVOrderByWithAggregationInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    teknisPenutupanDanPemulangan?: SortOrderInput | SortOrder
    validasiDataDelegasi?: SortOrderInput | SortOrder
    masukanDariMasyarakat?: SortOrderInput | SortOrder
    tindakLanjut?: SortOrderInput | SortOrder
    catatanPenerimaan?: SortOrderInput | SortOrder
    createdById?: SortOrder
    unitId?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: LaporanSafariVCountOrderByAggregateInput
    _max?: LaporanSafariVMaxOrderByAggregateInput
    _min?: LaporanSafariVMinOrderByAggregateInput
  }

  export type LaporanSafariVScalarWhereWithAggregatesInput = {
    AND?: LaporanSafariVScalarWhereWithAggregatesInput | LaporanSafariVScalarWhereWithAggregatesInput[]
    OR?: LaporanSafariVScalarWhereWithAggregatesInput[]
    NOT?: LaporanSafariVScalarWhereWithAggregatesInput | LaporanSafariVScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"LaporanSafariV"> | string
    panitiaSafariDaerahId?: StringWithAggregatesFilter<"LaporanSafariV"> | string
    periode?: StringWithAggregatesFilter<"LaporanSafariV"> | string
    status?: EnumStatusLaporanSafariWithAggregatesFilter<"LaporanSafariV"> | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: StringNullableWithAggregatesFilter<"LaporanSafariV"> | string | null
    validasiDataDelegasi?: StringNullableWithAggregatesFilter<"LaporanSafariV"> | string | null
    masukanDariMasyarakat?: StringNullableWithAggregatesFilter<"LaporanSafariV"> | string | null
    tindakLanjut?: StringNullableWithAggregatesFilter<"LaporanSafariV"> | string | null
    catatanPenerimaan?: StringNullableWithAggregatesFilter<"LaporanSafariV"> | string | null
    createdById?: StringWithAggregatesFilter<"LaporanSafariV"> | string
    unitId?: StringNullableWithAggregatesFilter<"LaporanSafariV"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"LaporanSafariV"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"LaporanSafariV"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"LaporanSafariV"> | Date | string
  }

  export type ModulSistemCreateInput = {
    id?: string
    kode: string
    nama: string
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: ModulSistemCreateNestedOneWithoutChildrenInput
    children?: ModulSistemCreateNestedManyWithoutParentInput
  }

  export type ModulSistemUncheckedCreateInput = {
    id?: string
    kode: string
    nama: string
    parentId?: string | null
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: ModulSistemUncheckedCreateNestedManyWithoutParentInput
  }

  export type ModulSistemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: ModulSistemUpdateOneWithoutChildrenNestedInput
    children?: ModulSistemUpdateManyWithoutParentNestedInput
  }

  export type ModulSistemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: ModulSistemUncheckedUpdateManyWithoutParentNestedInput
  }

  export type ModulSistemCreateManyInput = {
    id?: string
    kode: string
    nama: string
    parentId?: string | null
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ModulSistemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModulSistemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PanitiaSafariDaerahCreateInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateManyInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PanitiaSafariDaerahUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PanitiaSafariDaerahUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BasecampCreateInput = {
    id?: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun?: string | null
    kapasitas?: number
    penanggungJawab?: string | null
    noHp?: string | null
    status?: $Enums.StatusBasecamp
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutBasecampInput
  }

  export type BasecampUncheckedCreateInput = {
    id?: string
    panitiaSafariDaerahId: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun?: string | null
    kapasitas?: number
    penanggungJawab?: string | null
    noHp?: string | null
    status?: $Enums.StatusBasecamp
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BasecampUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutBasecampNestedInput
  }

  export type BasecampUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BasecampCreateManyInput = {
    id?: string
    panitiaSafariDaerahId: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun?: string | null
    kapasitas?: number
    penanggungJawab?: string | null
    noHp?: string | null
    status?: $Enums.StatusBasecamp
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BasecampUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BasecampUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelegasiSafariRamadanCreateInput = {
    id?: string
    namaDelegasi: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah?: string | null
    jenisPondok?: $Enums.JenisPondok | null
    himpunanPelajar?: string | null
    unitPondok?: string | null
    kamar?: string | null
    dusun?: string | null
    rtRw?: string | null
    desa?: string | null
    kecamatan?: string | null
    kabupatenKota?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutDelegasiInput
  }

  export type DelegasiSafariRamadanUncheckedCreateInput = {
    id?: string
    namaDelegasi: string
    panitiaSafariDaerahId: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah?: string | null
    jenisPondok?: $Enums.JenisPondok | null
    himpunanPelajar?: string | null
    unitPondok?: string | null
    kamar?: string | null
    dusun?: string | null
    rtRw?: string | null
    desa?: string | null
    kecamatan?: string | null
    kabupatenKota?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DelegasiSafariRamadanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutDelegasiNestedInput
  }

  export type DelegasiSafariRamadanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelegasiSafariRamadanCreateManyInput = {
    id?: string
    namaDelegasi: string
    panitiaSafariDaerahId: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah?: string | null
    jenisPondok?: $Enums.JenisPondok | null
    himpunanPelajar?: string | null
    unitPondok?: string | null
    kamar?: string | null
    dusun?: string | null
    rtRw?: string | null
    desa?: string | null
    kecamatan?: string | null
    kabupatenKota?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DelegasiSafariRamadanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelegasiSafariRamadanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunCreateInput = {
    id?: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahCreateNestedOneWithoutAkunInput
  }

  export type AkunUncheckedCreateInput = {
    id?: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    panitiaSafariDaerahId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AkunUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneWithoutAkunNestedInput
  }

  export type AkunUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    panitiaSafariDaerahId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunCreateManyInput = {
    id?: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    panitiaSafariDaerahId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AkunUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    panitiaSafariDaerahId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateInput = {
    id?: string
    action: string
    actorEmail: string
    entity: string
    entityId: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateInput = {
    id?: string
    action: string
    actorEmail: string
    entity: string
    entityId: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    actorEmail?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    actorEmail?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: string
    action: string
    actorEmail: string
    entity: string
    entityId: string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    actorEmail?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    actorEmail?: StringFieldUpdateOperationsInput | string
    entity?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type JurnalHarianSafariRamadanCreateInput = {
    id?: string
    delegasiId: string
    tanggal: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    kultumDilaksanakan?: boolean
    kultumIsi?: string | null
    kultumJumlahJamaah?: number | null
    kultumCatatan?: string | null
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: string | null
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: number | null
    pelajaranTpq?: string | null
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: string | null
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: string | null
    kulsubJumlahJamaah?: number | null
    kulsubCatatan?: string | null
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: string | null
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: string | null
    kegiatanPositifLain?: string | null
    adaKendala?: boolean
    kendalaCatatan?: string | null
    catatanUmum?: string | null
  }

  export type JurnalHarianSafariRamadanUncheckedCreateInput = {
    id?: string
    delegasiId: string
    tanggal: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    kultumDilaksanakan?: boolean
    kultumIsi?: string | null
    kultumJumlahJamaah?: number | null
    kultumCatatan?: string | null
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: string | null
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: number | null
    pelajaranTpq?: string | null
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: string | null
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: string | null
    kulsubJumlahJamaah?: number | null
    kulsubCatatan?: string | null
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: string | null
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: string | null
    kegiatanPositifLain?: string | null
    adaKendala?: boolean
    kendalaCatatan?: string | null
    catatanUmum?: string | null
  }

  export type JurnalHarianSafariRamadanUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    delegasiId?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kultumDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kultumIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kultumJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kultumCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarohDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    muasyarohCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    imamSubuh?: BoolFieldUpdateOperationsInput | boolean
    imamDzuhur?: BoolFieldUpdateOperationsInput | boolean
    imamAshar?: BoolFieldUpdateOperationsInput | boolean
    imamMaghrib?: BoolFieldUpdateOperationsInput | boolean
    imamIsya?: BoolFieldUpdateOperationsInput | boolean
    imamTarawihDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    mengajarTpqDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    jumlahSantriTpq?: NullableIntFieldUpdateOperationsInput | number | null
    pelajaranTpq?: NullableStringFieldUpdateOperationsInput | string | null
    ngajiKupingDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ngajiKupingMateri?: NullableStringFieldUpdateOperationsInput | string | null
    kuliahSubuhDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kulsubIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kulsubJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kulsubCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    ziarahMakamDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ziarahCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    baktiSosialDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    baktiSosialCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    kegiatanPositifLain?: NullableStringFieldUpdateOperationsInput | string | null
    adaKendala?: BoolFieldUpdateOperationsInput | boolean
    kendalaCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    catatanUmum?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type JurnalHarianSafariRamadanUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    delegasiId?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kultumDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kultumIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kultumJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kultumCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarohDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    muasyarohCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    imamSubuh?: BoolFieldUpdateOperationsInput | boolean
    imamDzuhur?: BoolFieldUpdateOperationsInput | boolean
    imamAshar?: BoolFieldUpdateOperationsInput | boolean
    imamMaghrib?: BoolFieldUpdateOperationsInput | boolean
    imamIsya?: BoolFieldUpdateOperationsInput | boolean
    imamTarawihDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    mengajarTpqDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    jumlahSantriTpq?: NullableIntFieldUpdateOperationsInput | number | null
    pelajaranTpq?: NullableStringFieldUpdateOperationsInput | string | null
    ngajiKupingDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ngajiKupingMateri?: NullableStringFieldUpdateOperationsInput | string | null
    kuliahSubuhDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kulsubIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kulsubJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kulsubCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    ziarahMakamDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ziarahCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    baktiSosialDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    baktiSosialCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    kegiatanPositifLain?: NullableStringFieldUpdateOperationsInput | string | null
    adaKendala?: BoolFieldUpdateOperationsInput | boolean
    kendalaCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    catatanUmum?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type JurnalHarianSafariRamadanCreateManyInput = {
    id?: string
    delegasiId: string
    tanggal: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    kultumDilaksanakan?: boolean
    kultumIsi?: string | null
    kultumJumlahJamaah?: number | null
    kultumCatatan?: string | null
    muasyarohDilaksanakan?: boolean
    muasyarohCatatan?: string | null
    imamSubuh?: boolean
    imamDzuhur?: boolean
    imamAshar?: boolean
    imamMaghrib?: boolean
    imamIsya?: boolean
    imamTarawihDilaksanakan?: boolean
    mengajarTpqDilaksanakan?: boolean
    jumlahSantriTpq?: number | null
    pelajaranTpq?: string | null
    ngajiKupingDilaksanakan?: boolean
    ngajiKupingMateri?: string | null
    kuliahSubuhDilaksanakan?: boolean
    kulsubIsi?: string | null
    kulsubJumlahJamaah?: number | null
    kulsubCatatan?: string | null
    ziarahMakamDilaksanakan?: boolean
    ziarahCatatan?: string | null
    baktiSosialDilaksanakan?: boolean
    baktiSosialCatatan?: string | null
    kegiatanPositifLain?: string | null
    adaKendala?: boolean
    kendalaCatatan?: string | null
    catatanUmum?: string | null
  }

  export type JurnalHarianSafariRamadanUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    delegasiId?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kultumDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kultumIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kultumJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kultumCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarohDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    muasyarohCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    imamSubuh?: BoolFieldUpdateOperationsInput | boolean
    imamDzuhur?: BoolFieldUpdateOperationsInput | boolean
    imamAshar?: BoolFieldUpdateOperationsInput | boolean
    imamMaghrib?: BoolFieldUpdateOperationsInput | boolean
    imamIsya?: BoolFieldUpdateOperationsInput | boolean
    imamTarawihDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    mengajarTpqDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    jumlahSantriTpq?: NullableIntFieldUpdateOperationsInput | number | null
    pelajaranTpq?: NullableStringFieldUpdateOperationsInput | string | null
    ngajiKupingDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ngajiKupingMateri?: NullableStringFieldUpdateOperationsInput | string | null
    kuliahSubuhDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kulsubIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kulsubJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kulsubCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    ziarahMakamDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ziarahCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    baktiSosialDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    baktiSosialCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    kegiatanPositifLain?: NullableStringFieldUpdateOperationsInput | string | null
    adaKendala?: BoolFieldUpdateOperationsInput | boolean
    kendalaCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    catatanUmum?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type JurnalHarianSafariRamadanUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    delegasiId?: StringFieldUpdateOperationsInput | string
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kultumDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kultumIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kultumJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kultumCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarohDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    muasyarohCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    imamSubuh?: BoolFieldUpdateOperationsInput | boolean
    imamDzuhur?: BoolFieldUpdateOperationsInput | boolean
    imamAshar?: BoolFieldUpdateOperationsInput | boolean
    imamMaghrib?: BoolFieldUpdateOperationsInput | boolean
    imamIsya?: BoolFieldUpdateOperationsInput | boolean
    imamTarawihDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    mengajarTpqDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    jumlahSantriTpq?: NullableIntFieldUpdateOperationsInput | number | null
    pelajaranTpq?: NullableStringFieldUpdateOperationsInput | string | null
    ngajiKupingDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ngajiKupingMateri?: NullableStringFieldUpdateOperationsInput | string | null
    kuliahSubuhDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    kulsubIsi?: NullableStringFieldUpdateOperationsInput | string | null
    kulsubJumlahJamaah?: NullableIntFieldUpdateOperationsInput | number | null
    kulsubCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    ziarahMakamDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    ziarahCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    baktiSosialDilaksanakan?: BoolFieldUpdateOperationsInput | boolean
    baktiSosialCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    kegiatanPositifLain?: NullableStringFieldUpdateOperationsInput | string | null
    adaKendala?: BoolFieldUpdateOperationsInput | boolean
    kendalaCatatan?: NullableStringFieldUpdateOperationsInput | string | null
    catatanUmum?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type LaporanSafariICreateInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: number
    jumlahDelegasiNonWajib?: number
    jumlahDelegasiQodlo?: number
    teknisPemberangkatan?: string | null
    lokasiSafariDakwah?: string | null
    titikDakwah?: string | null
    titikMukim?: string | null
    mckDanFasilitas?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutLaporanIInput
  }

  export type LaporanSafariIUncheckedCreateInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: number
    jumlahDelegasiNonWajib?: number
    jumlahDelegasiQodlo?: number
    teknisPemberangkatan?: string | null
    lokasiSafariDakwah?: string | null
    titikDakwah?: string | null
    titikMukim?: string | null
    mckDanFasilitas?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanINestedInput
  }

  export type LaporanSafariIUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariICreateManyInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: number
    jumlahDelegasiNonWajib?: number
    jumlahDelegasiQodlo?: number
    teknisPemberangkatan?: string | null
    lokasiSafariDakwah?: string | null
    titikDakwah?: string | null
    titikMukim?: string | null
    mckDanFasilitas?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIICreateInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: string | null
    konsumsi?: string | null
    kondisiEkonomiMasyarakat?: string | null
    sikapPerhatianPcPwHimasal?: string | null
    cekDataDelegasiDanMediator?: string | null
    sowanTokohMasyarakat?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutLaporanIIInput
  }

  export type LaporanSafariIIUncheckedCreateInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: string | null
    konsumsi?: string | null
    kondisiEkonomiMasyarakat?: string | null
    sikapPerhatianPcPwHimasal?: string | null
    cekDataDelegasiDanMediator?: string | null
    sowanTokohMasyarakat?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanIINestedInput
  }

  export type LaporanSafariIIUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIICreateManyInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: string | null
    konsumsi?: string | null
    kondisiEkonomiMasyarakat?: string | null
    sikapPerhatianPcPwHimasal?: string | null
    cekDataDelegasiDanMediator?: string | null
    sowanTokohMasyarakat?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIICreateInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: string | null
    teknisPemantauanPcPwBsr?: string | null
    partisipasiMasyarakat?: string | null
    perkembanganKegiatanDelegasi?: string | null
    muasyarahDanAnjangsana?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutLaporanIIIInput
  }

  export type LaporanSafariIIIUncheckedCreateInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: string | null
    teknisPemantauanPcPwBsr?: string | null
    partisipasiMasyarakat?: string | null
    perkembanganKegiatanDelegasi?: string | null
    muasyarahDanAnjangsana?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIIUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanIIINestedInput
  }

  export type LaporanSafariIIIUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIICreateManyInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: string | null
    teknisPemantauanPcPwBsr?: string | null
    partisipasiMasyarakat?: string | null
    perkembanganKegiatanDelegasi?: string | null
    muasyarahDanAnjangsana?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIIUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIIUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIVCreateInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    laporanHasilSidak?: string | null
    tanggapanMasyarakat?: string | null
    tingkatDayaSerapMateri?: string | null
    perkembanganProgramPanitia?: string | null
    perkembanganMuasyarah?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutLaporanIVInput
  }

  export type LaporanSafariIVUncheckedCreateInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    laporanHasilSidak?: string | null
    tanggapanMasyarakat?: string | null
    tingkatDayaSerapMateri?: string | null
    perkembanganProgramPanitia?: string | null
    perkembanganMuasyarah?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIVUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanIVNestedInput
  }

  export type LaporanSafariIVUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIVCreateManyInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    laporanHasilSidak?: string | null
    tanggapanMasyarakat?: string | null
    tingkatDayaSerapMateri?: string | null
    perkembanganProgramPanitia?: string | null
    perkembanganMuasyarah?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIVUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIVUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariVCreateInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: string | null
    validasiDataDelegasi?: string | null
    masukanDariMasyarakat?: string | null
    tindakLanjut?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    panitiaSafariDaerah: PanitiaSafariDaerahCreateNestedOneWithoutLaporanVInput
  }

  export type LaporanSafariVUncheckedCreateInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: string | null
    validasiDataDelegasi?: string | null
    masukanDariMasyarakat?: string | null
    tindakLanjut?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariVUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    panitiaSafariDaerah?: PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanVNestedInput
  }

  export type LaporanSafariVUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariVCreateManyInput = {
    id?: string
    panitiaSafariDaerahId: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: string | null
    validasiDataDelegasi?: string | null
    masukanDariMasyarakat?: string | null
    tindakLanjut?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariVUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariVUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    panitiaSafariDaerahId?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ModulSistemNullableScalarRelationFilter = {
    is?: ModulSistemWhereInput | null
    isNot?: ModulSistemWhereInput | null
  }

  export type ModulSistemListRelationFilter = {
    every?: ModulSistemWhereInput
    some?: ModulSistemWhereInput
    none?: ModulSistemWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ModulSistemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ModulSistemCountOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    parentId?: SortOrder
    urutan?: SortOrder
    route?: SortOrder
    iconKey?: SortOrder
    deskripsi?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ModulSistemAvgOrderByAggregateInput = {
    urutan?: SortOrder
  }

  export type ModulSistemMaxOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    parentId?: SortOrder
    urutan?: SortOrder
    route?: SortOrder
    iconKey?: SortOrder
    deskripsi?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ModulSistemMinOrderByAggregateInput = {
    id?: SortOrder
    kode?: SortOrder
    nama?: SortOrder
    parentId?: SortOrder
    urutan?: SortOrder
    route?: SortOrder
    iconKey?: SortOrder
    deskripsi?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ModulSistemSumOrderByAggregateInput = {
    urutan?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumTingkatKepengurusanFilter<$PrismaModel = never> = {
    equals?: $Enums.TingkatKepengurusan | EnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    in?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    notIn?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    not?: NestedEnumTingkatKepengurusanFilter<$PrismaModel> | $Enums.TingkatKepengurusan
  }

  export type PanitiaSafariDaerahNullableScalarRelationFilter = {
    is?: PanitiaSafariDaerahWhereInput | null
    isNot?: PanitiaSafariDaerahWhereInput | null
  }

  export type PanitiaSafariDaerahListRelationFilter = {
    every?: PanitiaSafariDaerahWhereInput
    some?: PanitiaSafariDaerahWhereInput
    none?: PanitiaSafariDaerahWhereInput
  }

  export type DelegasiSafariRamadanListRelationFilter = {
    every?: DelegasiSafariRamadanWhereInput
    some?: DelegasiSafariRamadanWhereInput
    none?: DelegasiSafariRamadanWhereInput
  }

  export type LaporanSafariIListRelationFilter = {
    every?: LaporanSafariIWhereInput
    some?: LaporanSafariIWhereInput
    none?: LaporanSafariIWhereInput
  }

  export type LaporanSafariIIListRelationFilter = {
    every?: LaporanSafariIIWhereInput
    some?: LaporanSafariIIWhereInput
    none?: LaporanSafariIIWhereInput
  }

  export type LaporanSafariIIIListRelationFilter = {
    every?: LaporanSafariIIIWhereInput
    some?: LaporanSafariIIIWhereInput
    none?: LaporanSafariIIIWhereInput
  }

  export type LaporanSafariIVListRelationFilter = {
    every?: LaporanSafariIVWhereInput
    some?: LaporanSafariIVWhereInput
    none?: LaporanSafariIVWhereInput
  }

  export type LaporanSafariVListRelationFilter = {
    every?: LaporanSafariVWhereInput
    some?: LaporanSafariVWhereInput
    none?: LaporanSafariVWhereInput
  }

  export type AkunListRelationFilter = {
    every?: AkunWhereInput
    some?: AkunWhereInput
    none?: AkunWhereInput
  }

  export type BasecampListRelationFilter = {
    every?: BasecampWhereInput
    some?: BasecampWhereInput
    none?: BasecampWhereInput
  }

  export type PanitiaSafariDaerahOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DelegasiSafariRamadanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LaporanSafariIOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LaporanSafariIIOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LaporanSafariIIIOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LaporanSafariIVOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LaporanSafariVOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AkunOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BasecampOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PanitiaSafariDaerahCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    kodeIndeks?: SortOrder
    tingkat?: SortOrder
    parentId?: SortOrder
    akunId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PanitiaSafariDaerahMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    kodeIndeks?: SortOrder
    tingkat?: SortOrder
    parentId?: SortOrder
    akunId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PanitiaSafariDaerahMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    kodeIndeks?: SortOrder
    tingkat?: SortOrder
    parentId?: SortOrder
    akunId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumTingkatKepengurusanWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TingkatKepengurusan | EnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    in?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    notIn?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    not?: NestedEnumTingkatKepengurusanWithAggregatesFilter<$PrismaModel> | $Enums.TingkatKepengurusan
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTingkatKepengurusanFilter<$PrismaModel>
    _max?: NestedEnumTingkatKepengurusanFilter<$PrismaModel>
  }

  export type EnumStatusBasecampFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBasecamp | EnumStatusBasecampFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusBasecampFilter<$PrismaModel> | $Enums.StatusBasecamp
  }

  export type PanitiaSafariDaerahScalarRelationFilter = {
    is?: PanitiaSafariDaerahWhereInput
    isNot?: PanitiaSafariDaerahWhereInput
  }

  export type BasecampCountOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    nama?: SortOrder
    alamat?: SortOrder
    provinsi?: SortOrder
    kabupaten?: SortOrder
    kecamatan?: SortOrder
    dusun?: SortOrder
    kapasitas?: SortOrder
    penanggungJawab?: SortOrder
    noHp?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BasecampAvgOrderByAggregateInput = {
    kapasitas?: SortOrder
  }

  export type BasecampMaxOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    nama?: SortOrder
    alamat?: SortOrder
    provinsi?: SortOrder
    kabupaten?: SortOrder
    kecamatan?: SortOrder
    dusun?: SortOrder
    kapasitas?: SortOrder
    penanggungJawab?: SortOrder
    noHp?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BasecampMinOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    nama?: SortOrder
    alamat?: SortOrder
    provinsi?: SortOrder
    kabupaten?: SortOrder
    kecamatan?: SortOrder
    dusun?: SortOrder
    kapasitas?: SortOrder
    penanggungJawab?: SortOrder
    noHp?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BasecampSumOrderByAggregateInput = {
    kapasitas?: SortOrder
  }

  export type EnumStatusBasecampWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBasecamp | EnumStatusBasecampFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusBasecampWithAggregatesFilter<$PrismaModel> | $Enums.StatusBasecamp
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBasecampFilter<$PrismaModel>
    _max?: NestedEnumStatusBasecampFilter<$PrismaModel>
  }

  export type EnumJenisPondokNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisPondok | EnumJenisPondokFieldRefInput<$PrismaModel> | null
    in?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    not?: NestedEnumJenisPondokNullableFilter<$PrismaModel> | $Enums.JenisPondok | null
  }

  export type DelegasiSafariRamadanCountOrderByAggregateInput = {
    id?: SortOrder
    namaDelegasi?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    namaMediator?: SortOrder
    asalDaerah?: SortOrder
    jenisPondok?: SortOrder
    himpunanPelajar?: SortOrder
    unitPondok?: SortOrder
    kamar?: SortOrder
    dusun?: SortOrder
    rtRw?: SortOrder
    desa?: SortOrder
    kecamatan?: SortOrder
    kabupatenKota?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DelegasiSafariRamadanMaxOrderByAggregateInput = {
    id?: SortOrder
    namaDelegasi?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    namaMediator?: SortOrder
    asalDaerah?: SortOrder
    jenisPondok?: SortOrder
    himpunanPelajar?: SortOrder
    unitPondok?: SortOrder
    kamar?: SortOrder
    dusun?: SortOrder
    rtRw?: SortOrder
    desa?: SortOrder
    kecamatan?: SortOrder
    kabupatenKota?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DelegasiSafariRamadanMinOrderByAggregateInput = {
    id?: SortOrder
    namaDelegasi?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    namaMediator?: SortOrder
    asalDaerah?: SortOrder
    jenisPondok?: SortOrder
    himpunanPelajar?: SortOrder
    unitPondok?: SortOrder
    kamar?: SortOrder
    dusun?: SortOrder
    rtRw?: SortOrder
    desa?: SortOrder
    kecamatan?: SortOrder
    kabupatenKota?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumJenisPondokNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisPondok | EnumJenisPondokFieldRefInput<$PrismaModel> | null
    in?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    not?: NestedEnumJenisPondokNullableWithAggregatesFilter<$PrismaModel> | $Enums.JenisPondok | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumJenisPondokNullableFilter<$PrismaModel>
    _max?: NestedEnumJenisPondokNullableFilter<$PrismaModel>
  }

  export type EnumJenisAkunFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisAkun | EnumJenisAkunFieldRefInput<$PrismaModel>
    in?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    notIn?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    not?: NestedEnumJenisAkunFilter<$PrismaModel> | $Enums.JenisAkun
  }

  export type AkunCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    jenisAkun?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AkunMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    jenisAkun?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AkunMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    jenisAkun?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumJenisAkunWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisAkun | EnumJenisAkunFieldRefInput<$PrismaModel>
    in?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    notIn?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    not?: NestedEnumJenisAkunWithAggregatesFilter<$PrismaModel> | $Enums.JenisAkun
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJenisAkunFilter<$PrismaModel>
    _max?: NestedEnumJenisAkunFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    actorEmail?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    actorEmail?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    action?: SortOrder
    actorEmail?: SortOrder
    entity?: SortOrder
    entityId?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type JurnalHarianSafariRamadanDelegasiIdTanggalCompoundUniqueInput = {
    delegasiId: string
    tanggal: Date | string
  }

  export type JurnalHarianSafariRamadanCountOrderByAggregateInput = {
    id?: SortOrder
    delegasiId?: SortOrder
    tanggal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kultumDilaksanakan?: SortOrder
    kultumIsi?: SortOrder
    kultumJumlahJamaah?: SortOrder
    kultumCatatan?: SortOrder
    muasyarohDilaksanakan?: SortOrder
    muasyarohCatatan?: SortOrder
    imamSubuh?: SortOrder
    imamDzuhur?: SortOrder
    imamAshar?: SortOrder
    imamMaghrib?: SortOrder
    imamIsya?: SortOrder
    imamTarawihDilaksanakan?: SortOrder
    mengajarTpqDilaksanakan?: SortOrder
    jumlahSantriTpq?: SortOrder
    pelajaranTpq?: SortOrder
    ngajiKupingDilaksanakan?: SortOrder
    ngajiKupingMateri?: SortOrder
    kuliahSubuhDilaksanakan?: SortOrder
    kulsubIsi?: SortOrder
    kulsubJumlahJamaah?: SortOrder
    kulsubCatatan?: SortOrder
    ziarahMakamDilaksanakan?: SortOrder
    ziarahCatatan?: SortOrder
    baktiSosialDilaksanakan?: SortOrder
    baktiSosialCatatan?: SortOrder
    kegiatanPositifLain?: SortOrder
    adaKendala?: SortOrder
    kendalaCatatan?: SortOrder
    catatanUmum?: SortOrder
  }

  export type JurnalHarianSafariRamadanAvgOrderByAggregateInput = {
    kultumJumlahJamaah?: SortOrder
    jumlahSantriTpq?: SortOrder
    kulsubJumlahJamaah?: SortOrder
  }

  export type JurnalHarianSafariRamadanMaxOrderByAggregateInput = {
    id?: SortOrder
    delegasiId?: SortOrder
    tanggal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kultumDilaksanakan?: SortOrder
    kultumIsi?: SortOrder
    kultumJumlahJamaah?: SortOrder
    kultumCatatan?: SortOrder
    muasyarohDilaksanakan?: SortOrder
    muasyarohCatatan?: SortOrder
    imamSubuh?: SortOrder
    imamDzuhur?: SortOrder
    imamAshar?: SortOrder
    imamMaghrib?: SortOrder
    imamIsya?: SortOrder
    imamTarawihDilaksanakan?: SortOrder
    mengajarTpqDilaksanakan?: SortOrder
    jumlahSantriTpq?: SortOrder
    pelajaranTpq?: SortOrder
    ngajiKupingDilaksanakan?: SortOrder
    ngajiKupingMateri?: SortOrder
    kuliahSubuhDilaksanakan?: SortOrder
    kulsubIsi?: SortOrder
    kulsubJumlahJamaah?: SortOrder
    kulsubCatatan?: SortOrder
    ziarahMakamDilaksanakan?: SortOrder
    ziarahCatatan?: SortOrder
    baktiSosialDilaksanakan?: SortOrder
    baktiSosialCatatan?: SortOrder
    kegiatanPositifLain?: SortOrder
    adaKendala?: SortOrder
    kendalaCatatan?: SortOrder
    catatanUmum?: SortOrder
  }

  export type JurnalHarianSafariRamadanMinOrderByAggregateInput = {
    id?: SortOrder
    delegasiId?: SortOrder
    tanggal?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kultumDilaksanakan?: SortOrder
    kultumIsi?: SortOrder
    kultumJumlahJamaah?: SortOrder
    kultumCatatan?: SortOrder
    muasyarohDilaksanakan?: SortOrder
    muasyarohCatatan?: SortOrder
    imamSubuh?: SortOrder
    imamDzuhur?: SortOrder
    imamAshar?: SortOrder
    imamMaghrib?: SortOrder
    imamIsya?: SortOrder
    imamTarawihDilaksanakan?: SortOrder
    mengajarTpqDilaksanakan?: SortOrder
    jumlahSantriTpq?: SortOrder
    pelajaranTpq?: SortOrder
    ngajiKupingDilaksanakan?: SortOrder
    ngajiKupingMateri?: SortOrder
    kuliahSubuhDilaksanakan?: SortOrder
    kulsubIsi?: SortOrder
    kulsubJumlahJamaah?: SortOrder
    kulsubCatatan?: SortOrder
    ziarahMakamDilaksanakan?: SortOrder
    ziarahCatatan?: SortOrder
    baktiSosialDilaksanakan?: SortOrder
    baktiSosialCatatan?: SortOrder
    kegiatanPositifLain?: SortOrder
    adaKendala?: SortOrder
    kendalaCatatan?: SortOrder
    catatanUmum?: SortOrder
  }

  export type JurnalHarianSafariRamadanSumOrderByAggregateInput = {
    kultumJumlahJamaah?: SortOrder
    jumlahSantriTpq?: SortOrder
    kulsubJumlahJamaah?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumStatusLaporanSafariFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLaporanSafari | EnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusLaporanSafariFilter<$PrismaModel> | $Enums.StatusLaporanSafari
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type LaporanSafariIPanitiaSafariDaerahIdPeriodeCompoundUniqueInput = {
    panitiaSafariDaerahId: string
    periode: string
  }

  export type LaporanSafariICountOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
    teknisPemberangkatan?: SortOrder
    lokasiSafariDakwah?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    mckDanFasilitas?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIAvgOrderByAggregateInput = {
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
  }

  export type LaporanSafariIMaxOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
    teknisPemberangkatan?: SortOrder
    lokasiSafariDakwah?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    mckDanFasilitas?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIMinOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
    teknisPemberangkatan?: SortOrder
    lokasiSafariDakwah?: SortOrder
    titikDakwah?: SortOrder
    titikMukim?: SortOrder
    mckDanFasilitas?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariISumOrderByAggregateInput = {
    jumlahDelegasiWajib?: SortOrder
    jumlahDelegasiNonWajib?: SortOrder
    jumlahDelegasiQodlo?: SortOrder
  }

  export type EnumStatusLaporanSafariWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLaporanSafari | EnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusLaporanSafariWithAggregatesFilter<$PrismaModel> | $Enums.StatusLaporanSafari
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusLaporanSafariFilter<$PrismaModel>
    _max?: NestedEnumStatusLaporanSafariFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type LaporanSafariIIPanitiaSafariDaerahIdPeriodeCompoundUniqueInput = {
    panitiaSafariDaerahId: string
    periode: string
  }

  export type LaporanSafariIICountOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    cekKegiatanDelegasi?: SortOrder
    konsumsi?: SortOrder
    kondisiEkonomiMasyarakat?: SortOrder
    sikapPerhatianPcPwHimasal?: SortOrder
    cekDataDelegasiDanMediator?: SortOrder
    sowanTokohMasyarakat?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIIMaxOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    cekKegiatanDelegasi?: SortOrder
    konsumsi?: SortOrder
    kondisiEkonomiMasyarakat?: SortOrder
    sikapPerhatianPcPwHimasal?: SortOrder
    cekDataDelegasiDanMediator?: SortOrder
    sowanTokohMasyarakat?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIIMinOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    cekKegiatanDelegasi?: SortOrder
    konsumsi?: SortOrder
    kondisiEkonomiMasyarakat?: SortOrder
    sikapPerhatianPcPwHimasal?: SortOrder
    cekDataDelegasiDanMediator?: SortOrder
    sowanTokohMasyarakat?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIIIPanitiaSafariDaerahIdPeriodeCompoundUniqueInput = {
    panitiaSafariDaerahId: string
    periode: string
  }

  export type LaporanSafariIIICountOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    tingkatKeagamaanMasyarakat?: SortOrder
    teknisPemantauanPcPwBsr?: SortOrder
    partisipasiMasyarakat?: SortOrder
    perkembanganKegiatanDelegasi?: SortOrder
    muasyarahDanAnjangsana?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIIIMaxOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    tingkatKeagamaanMasyarakat?: SortOrder
    teknisPemantauanPcPwBsr?: SortOrder
    partisipasiMasyarakat?: SortOrder
    perkembanganKegiatanDelegasi?: SortOrder
    muasyarahDanAnjangsana?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIIIMinOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    tingkatKeagamaanMasyarakat?: SortOrder
    teknisPemantauanPcPwBsr?: SortOrder
    partisipasiMasyarakat?: SortOrder
    perkembanganKegiatanDelegasi?: SortOrder
    muasyarahDanAnjangsana?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIVPanitiaSafariDaerahIdPeriodeCompoundUniqueInput = {
    panitiaSafariDaerahId: string
    periode: string
  }

  export type LaporanSafariIVCountOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    laporanHasilSidak?: SortOrder
    tanggapanMasyarakat?: SortOrder
    tingkatDayaSerapMateri?: SortOrder
    perkembanganProgramPanitia?: SortOrder
    perkembanganMuasyarah?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIVMaxOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    laporanHasilSidak?: SortOrder
    tanggapanMasyarakat?: SortOrder
    tingkatDayaSerapMateri?: SortOrder
    perkembanganProgramPanitia?: SortOrder
    perkembanganMuasyarah?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariIVMinOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    laporanHasilSidak?: SortOrder
    tanggapanMasyarakat?: SortOrder
    tingkatDayaSerapMateri?: SortOrder
    perkembanganProgramPanitia?: SortOrder
    perkembanganMuasyarah?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariVPanitiaSafariDaerahIdPeriodeCompoundUniqueInput = {
    panitiaSafariDaerahId: string
    periode: string
  }

  export type LaporanSafariVCountOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    teknisPenutupanDanPemulangan?: SortOrder
    validasiDataDelegasi?: SortOrder
    masukanDariMasyarakat?: SortOrder
    tindakLanjut?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariVMaxOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    teknisPenutupanDanPemulangan?: SortOrder
    validasiDataDelegasi?: SortOrder
    masukanDariMasyarakat?: SortOrder
    tindakLanjut?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type LaporanSafariVMinOrderByAggregateInput = {
    id?: SortOrder
    panitiaSafariDaerahId?: SortOrder
    periode?: SortOrder
    status?: SortOrder
    teknisPenutupanDanPemulangan?: SortOrder
    validasiDataDelegasi?: SortOrder
    masukanDariMasyarakat?: SortOrder
    tindakLanjut?: SortOrder
    catatanPenerimaan?: SortOrder
    createdById?: SortOrder
    unitId?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ModulSistemCreateNestedOneWithoutChildrenInput = {
    create?: XOR<ModulSistemCreateWithoutChildrenInput, ModulSistemUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: ModulSistemCreateOrConnectWithoutChildrenInput
    connect?: ModulSistemWhereUniqueInput
  }

  export type ModulSistemCreateNestedManyWithoutParentInput = {
    create?: XOR<ModulSistemCreateWithoutParentInput, ModulSistemUncheckedCreateWithoutParentInput> | ModulSistemCreateWithoutParentInput[] | ModulSistemUncheckedCreateWithoutParentInput[]
    connectOrCreate?: ModulSistemCreateOrConnectWithoutParentInput | ModulSistemCreateOrConnectWithoutParentInput[]
    createMany?: ModulSistemCreateManyParentInputEnvelope
    connect?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
  }

  export type ModulSistemUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<ModulSistemCreateWithoutParentInput, ModulSistemUncheckedCreateWithoutParentInput> | ModulSistemCreateWithoutParentInput[] | ModulSistemUncheckedCreateWithoutParentInput[]
    connectOrCreate?: ModulSistemCreateOrConnectWithoutParentInput | ModulSistemCreateOrConnectWithoutParentInput[]
    createMany?: ModulSistemCreateManyParentInputEnvelope
    connect?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ModulSistemUpdateOneWithoutChildrenNestedInput = {
    create?: XOR<ModulSistemCreateWithoutChildrenInput, ModulSistemUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: ModulSistemCreateOrConnectWithoutChildrenInput
    upsert?: ModulSistemUpsertWithoutChildrenInput
    disconnect?: ModulSistemWhereInput | boolean
    delete?: ModulSistemWhereInput | boolean
    connect?: ModulSistemWhereUniqueInput
    update?: XOR<XOR<ModulSistemUpdateToOneWithWhereWithoutChildrenInput, ModulSistemUpdateWithoutChildrenInput>, ModulSistemUncheckedUpdateWithoutChildrenInput>
  }

  export type ModulSistemUpdateManyWithoutParentNestedInput = {
    create?: XOR<ModulSistemCreateWithoutParentInput, ModulSistemUncheckedCreateWithoutParentInput> | ModulSistemCreateWithoutParentInput[] | ModulSistemUncheckedCreateWithoutParentInput[]
    connectOrCreate?: ModulSistemCreateOrConnectWithoutParentInput | ModulSistemCreateOrConnectWithoutParentInput[]
    upsert?: ModulSistemUpsertWithWhereUniqueWithoutParentInput | ModulSistemUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: ModulSistemCreateManyParentInputEnvelope
    set?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    disconnect?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    delete?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    connect?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    update?: ModulSistemUpdateWithWhereUniqueWithoutParentInput | ModulSistemUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: ModulSistemUpdateManyWithWhereWithoutParentInput | ModulSistemUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: ModulSistemScalarWhereInput | ModulSistemScalarWhereInput[]
  }

  export type ModulSistemUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<ModulSistemCreateWithoutParentInput, ModulSistemUncheckedCreateWithoutParentInput> | ModulSistemCreateWithoutParentInput[] | ModulSistemUncheckedCreateWithoutParentInput[]
    connectOrCreate?: ModulSistemCreateOrConnectWithoutParentInput | ModulSistemCreateOrConnectWithoutParentInput[]
    upsert?: ModulSistemUpsertWithWhereUniqueWithoutParentInput | ModulSistemUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: ModulSistemCreateManyParentInputEnvelope
    set?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    disconnect?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    delete?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    connect?: ModulSistemWhereUniqueInput | ModulSistemWhereUniqueInput[]
    update?: ModulSistemUpdateWithWhereUniqueWithoutParentInput | ModulSistemUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: ModulSistemUpdateManyWithWhereWithoutParentInput | ModulSistemUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: ModulSistemScalarWhereInput | ModulSistemScalarWhereInput[]
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutChildrenInput, PanitiaSafariDaerahUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutChildrenInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type PanitiaSafariDaerahCreateNestedManyWithoutParentInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutParentInput, PanitiaSafariDaerahUncheckedCreateWithoutParentInput> | PanitiaSafariDaerahCreateWithoutParentInput[] | PanitiaSafariDaerahUncheckedCreateWithoutParentInput[]
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutParentInput | PanitiaSafariDaerahCreateOrConnectWithoutParentInput[]
    createMany?: PanitiaSafariDaerahCreateManyParentInputEnvelope
    connect?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
  }

  export type DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput> | DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput[] | DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
  }

  export type LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariICreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
  }

  export type LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIICreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
  }

  export type LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIIICreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
  }

  export type LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIVCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
  }

  export type LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariVCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
  }

  export type AkunCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<AkunCreateWithoutPanitiaSafariDaerahInput, AkunUncheckedCreateWithoutPanitiaSafariDaerahInput> | AkunCreateWithoutPanitiaSafariDaerahInput[] | AkunUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: AkunCreateOrConnectWithoutPanitiaSafariDaerahInput | AkunCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: AkunCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
  }

  export type BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<BasecampCreateWithoutPanitiaSafariDaerahInput, BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput> | BasecampCreateWithoutPanitiaSafariDaerahInput[] | BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput | BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: BasecampCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
  }

  export type PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutParentInput, PanitiaSafariDaerahUncheckedCreateWithoutParentInput> | PanitiaSafariDaerahCreateWithoutParentInput[] | PanitiaSafariDaerahUncheckedCreateWithoutParentInput[]
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutParentInput | PanitiaSafariDaerahCreateOrConnectWithoutParentInput[]
    createMany?: PanitiaSafariDaerahCreateManyParentInputEnvelope
    connect?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
  }

  export type DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput> | DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput[] | DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
  }

  export type LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariICreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
  }

  export type LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIICreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
  }

  export type LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIIICreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
  }

  export type LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIVCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
  }

  export type LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<LaporanSafariVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariVCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
  }

  export type AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<AkunCreateWithoutPanitiaSafariDaerahInput, AkunUncheckedCreateWithoutPanitiaSafariDaerahInput> | AkunCreateWithoutPanitiaSafariDaerahInput[] | AkunUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: AkunCreateOrConnectWithoutPanitiaSafariDaerahInput | AkunCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: AkunCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
  }

  export type BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput = {
    create?: XOR<BasecampCreateWithoutPanitiaSafariDaerahInput, BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput> | BasecampCreateWithoutPanitiaSafariDaerahInput[] | BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput | BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    createMany?: BasecampCreateManyPanitiaSafariDaerahInputEnvelope
    connect?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
  }

  export type EnumTingkatKepengurusanFieldUpdateOperationsInput = {
    set?: $Enums.TingkatKepengurusan
  }

  export type PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutChildrenInput, PanitiaSafariDaerahUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutChildrenInput
    upsert?: PanitiaSafariDaerahUpsertWithoutChildrenInput
    disconnect?: PanitiaSafariDaerahWhereInput | boolean
    delete?: PanitiaSafariDaerahWhereInput | boolean
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutChildrenInput, PanitiaSafariDaerahUpdateWithoutChildrenInput>, PanitiaSafariDaerahUncheckedUpdateWithoutChildrenInput>
  }

  export type PanitiaSafariDaerahUpdateManyWithoutParentNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutParentInput, PanitiaSafariDaerahUncheckedCreateWithoutParentInput> | PanitiaSafariDaerahCreateWithoutParentInput[] | PanitiaSafariDaerahUncheckedCreateWithoutParentInput[]
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutParentInput | PanitiaSafariDaerahCreateOrConnectWithoutParentInput[]
    upsert?: PanitiaSafariDaerahUpsertWithWhereUniqueWithoutParentInput | PanitiaSafariDaerahUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: PanitiaSafariDaerahCreateManyParentInputEnvelope
    set?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    disconnect?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    delete?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    connect?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    update?: PanitiaSafariDaerahUpdateWithWhereUniqueWithoutParentInput | PanitiaSafariDaerahUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: PanitiaSafariDaerahUpdateManyWithWhereWithoutParentInput | PanitiaSafariDaerahUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: PanitiaSafariDaerahScalarWhereInput | PanitiaSafariDaerahScalarWhereInput[]
  }

  export type DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput> | DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput[] | DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: DelegasiSafariRamadanUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInputEnvelope
    set?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    disconnect?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    delete?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    connect?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    update?: DelegasiSafariRamadanUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: DelegasiSafariRamadanUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: DelegasiSafariRamadanScalarWhereInput | DelegasiSafariRamadanScalarWhereInput[]
  }

  export type LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariICreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    disconnect?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    delete?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    connect?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    update?: LaporanSafariIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIScalarWhereInput | LaporanSafariIScalarWhereInput[]
  }

  export type LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIICreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    disconnect?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    delete?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    connect?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    update?: LaporanSafariIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIIScalarWhereInput | LaporanSafariIIScalarWhereInput[]
  }

  export type LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIIICreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    disconnect?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    delete?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    connect?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    update?: LaporanSafariIIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIIIScalarWhereInput | LaporanSafariIIIScalarWhereInput[]
  }

  export type LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIVCreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    disconnect?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    delete?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    connect?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    update?: LaporanSafariIVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIVScalarWhereInput | LaporanSafariIVScalarWhereInput[]
  }

  export type LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariVCreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    disconnect?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    delete?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    connect?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    update?: LaporanSafariVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariVScalarWhereInput | LaporanSafariVScalarWhereInput[]
  }

  export type AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<AkunCreateWithoutPanitiaSafariDaerahInput, AkunUncheckedCreateWithoutPanitiaSafariDaerahInput> | AkunCreateWithoutPanitiaSafariDaerahInput[] | AkunUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: AkunCreateOrConnectWithoutPanitiaSafariDaerahInput | AkunCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: AkunUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | AkunUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: AkunCreateManyPanitiaSafariDaerahInputEnvelope
    set?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    disconnect?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    delete?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    connect?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    update?: AkunUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | AkunUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: AkunUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | AkunUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: AkunScalarWhereInput | AkunScalarWhereInput[]
  }

  export type BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<BasecampCreateWithoutPanitiaSafariDaerahInput, BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput> | BasecampCreateWithoutPanitiaSafariDaerahInput[] | BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput | BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: BasecampUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | BasecampUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: BasecampCreateManyPanitiaSafariDaerahInputEnvelope
    set?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    disconnect?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    delete?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    connect?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    update?: BasecampUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | BasecampUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: BasecampUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | BasecampUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: BasecampScalarWhereInput | BasecampScalarWhereInput[]
  }

  export type PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutParentInput, PanitiaSafariDaerahUncheckedCreateWithoutParentInput> | PanitiaSafariDaerahCreateWithoutParentInput[] | PanitiaSafariDaerahUncheckedCreateWithoutParentInput[]
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutParentInput | PanitiaSafariDaerahCreateOrConnectWithoutParentInput[]
    upsert?: PanitiaSafariDaerahUpsertWithWhereUniqueWithoutParentInput | PanitiaSafariDaerahUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: PanitiaSafariDaerahCreateManyParentInputEnvelope
    set?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    disconnect?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    delete?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    connect?: PanitiaSafariDaerahWhereUniqueInput | PanitiaSafariDaerahWhereUniqueInput[]
    update?: PanitiaSafariDaerahUpdateWithWhereUniqueWithoutParentInput | PanitiaSafariDaerahUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: PanitiaSafariDaerahUpdateManyWithWhereWithoutParentInput | PanitiaSafariDaerahUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: PanitiaSafariDaerahScalarWhereInput | PanitiaSafariDaerahScalarWhereInput[]
  }

  export type DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput> | DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput[] | DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: DelegasiSafariRamadanUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInputEnvelope
    set?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    disconnect?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    delete?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    connect?: DelegasiSafariRamadanWhereUniqueInput | DelegasiSafariRamadanWhereUniqueInput[]
    update?: DelegasiSafariRamadanUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: DelegasiSafariRamadanUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | DelegasiSafariRamadanUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: DelegasiSafariRamadanScalarWhereInput | DelegasiSafariRamadanScalarWhereInput[]
  }

  export type LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariICreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    disconnect?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    delete?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    connect?: LaporanSafariIWhereUniqueInput | LaporanSafariIWhereUniqueInput[]
    update?: LaporanSafariIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIScalarWhereInput | LaporanSafariIScalarWhereInput[]
  }

  export type LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIICreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    disconnect?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    delete?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    connect?: LaporanSafariIIWhereUniqueInput | LaporanSafariIIWhereUniqueInput[]
    update?: LaporanSafariIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIIScalarWhereInput | LaporanSafariIIScalarWhereInput[]
  }

  export type LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIIICreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    disconnect?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    delete?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    connect?: LaporanSafariIIIWhereUniqueInput | LaporanSafariIIIWhereUniqueInput[]
    update?: LaporanSafariIIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIIIScalarWhereInput | LaporanSafariIIIScalarWhereInput[]
  }

  export type LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariIVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariIVCreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    disconnect?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    delete?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    connect?: LaporanSafariIVWhereUniqueInput | LaporanSafariIVWhereUniqueInput[]
    update?: LaporanSafariIVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariIVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariIVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariIVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariIVScalarWhereInput | LaporanSafariIVScalarWhereInput[]
  }

  export type LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<LaporanSafariVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput> | LaporanSafariVCreateWithoutPanitiaSafariDaerahInput[] | LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput | LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: LaporanSafariVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: LaporanSafariVCreateManyPanitiaSafariDaerahInputEnvelope
    set?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    disconnect?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    delete?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    connect?: LaporanSafariVWhereUniqueInput | LaporanSafariVWhereUniqueInput[]
    update?: LaporanSafariVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | LaporanSafariVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: LaporanSafariVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | LaporanSafariVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: LaporanSafariVScalarWhereInput | LaporanSafariVScalarWhereInput[]
  }

  export type AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<AkunCreateWithoutPanitiaSafariDaerahInput, AkunUncheckedCreateWithoutPanitiaSafariDaerahInput> | AkunCreateWithoutPanitiaSafariDaerahInput[] | AkunUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: AkunCreateOrConnectWithoutPanitiaSafariDaerahInput | AkunCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: AkunUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | AkunUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: AkunCreateManyPanitiaSafariDaerahInputEnvelope
    set?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    disconnect?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    delete?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    connect?: AkunWhereUniqueInput | AkunWhereUniqueInput[]
    update?: AkunUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | AkunUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: AkunUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | AkunUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: AkunScalarWhereInput | AkunScalarWhereInput[]
  }

  export type BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput = {
    create?: XOR<BasecampCreateWithoutPanitiaSafariDaerahInput, BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput> | BasecampCreateWithoutPanitiaSafariDaerahInput[] | BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput[]
    connectOrCreate?: BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput | BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput[]
    upsert?: BasecampUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput | BasecampUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    createMany?: BasecampCreateManyPanitiaSafariDaerahInputEnvelope
    set?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    disconnect?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    delete?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    connect?: BasecampWhereUniqueInput | BasecampWhereUniqueInput[]
    update?: BasecampUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput | BasecampUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput[]
    updateMany?: BasecampUpdateManyWithWhereWithoutPanitiaSafariDaerahInput | BasecampUpdateManyWithWhereWithoutPanitiaSafariDaerahInput[]
    deleteMany?: BasecampScalarWhereInput | BasecampScalarWhereInput[]
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutBasecampInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutBasecampInput, PanitiaSafariDaerahUncheckedCreateWithoutBasecampInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutBasecampInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type EnumStatusBasecampFieldUpdateOperationsInput = {
    set?: $Enums.StatusBasecamp
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutBasecampNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutBasecampInput, PanitiaSafariDaerahUncheckedCreateWithoutBasecampInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutBasecampInput
    upsert?: PanitiaSafariDaerahUpsertWithoutBasecampInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutBasecampInput, PanitiaSafariDaerahUpdateWithoutBasecampInput>, PanitiaSafariDaerahUncheckedUpdateWithoutBasecampInput>
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutDelegasiInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutDelegasiInput, PanitiaSafariDaerahUncheckedCreateWithoutDelegasiInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutDelegasiInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type NullableEnumJenisPondokFieldUpdateOperationsInput = {
    set?: $Enums.JenisPondok | null
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutDelegasiNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutDelegasiInput, PanitiaSafariDaerahUncheckedCreateWithoutDelegasiInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutDelegasiInput
    upsert?: PanitiaSafariDaerahUpsertWithoutDelegasiInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutDelegasiInput, PanitiaSafariDaerahUpdateWithoutDelegasiInput>, PanitiaSafariDaerahUncheckedUpdateWithoutDelegasiInput>
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutAkunInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutAkunInput, PanitiaSafariDaerahUncheckedCreateWithoutAkunInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutAkunInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type EnumJenisAkunFieldUpdateOperationsInput = {
    set?: $Enums.JenisAkun
  }

  export type PanitiaSafariDaerahUpdateOneWithoutAkunNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutAkunInput, PanitiaSafariDaerahUncheckedCreateWithoutAkunInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutAkunInput
    upsert?: PanitiaSafariDaerahUpsertWithoutAkunInput
    disconnect?: PanitiaSafariDaerahWhereInput | boolean
    delete?: PanitiaSafariDaerahWhereInput | boolean
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutAkunInput, PanitiaSafariDaerahUpdateWithoutAkunInput>, PanitiaSafariDaerahUncheckedUpdateWithoutAkunInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutLaporanIInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type EnumStatusLaporanSafariFieldUpdateOperationsInput = {
    set?: $Enums.StatusLaporanSafari
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanINestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIInput
    upsert?: PanitiaSafariDaerahUpsertWithoutLaporanIInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIInput, PanitiaSafariDaerahUpdateWithoutLaporanIInput>, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIInput>
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutLaporanIIInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIIInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanIINestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIIInput
    upsert?: PanitiaSafariDaerahUpsertWithoutLaporanIIInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIIInput, PanitiaSafariDaerahUpdateWithoutLaporanIIInput>, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIInput>
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutLaporanIIIInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIIInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIIIInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanIIINestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIIInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIIIInput
    upsert?: PanitiaSafariDaerahUpsertWithoutLaporanIIIInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIIIInput, PanitiaSafariDaerahUpdateWithoutLaporanIIIInput>, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIIInput>
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutLaporanIVInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIVInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIVInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanIVNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanIVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIVInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanIVInput
    upsert?: PanitiaSafariDaerahUpsertWithoutLaporanIVInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIVInput, PanitiaSafariDaerahUpdateWithoutLaporanIVInput>, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIVInput>
  }

  export type PanitiaSafariDaerahCreateNestedOneWithoutLaporanVInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanVInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanVInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
  }

  export type PanitiaSafariDaerahUpdateOneRequiredWithoutLaporanVNestedInput = {
    create?: XOR<PanitiaSafariDaerahCreateWithoutLaporanVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanVInput>
    connectOrCreate?: PanitiaSafariDaerahCreateOrConnectWithoutLaporanVInput
    upsert?: PanitiaSafariDaerahUpsertWithoutLaporanVInput
    connect?: PanitiaSafariDaerahWhereUniqueInput
    update?: XOR<XOR<PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanVInput, PanitiaSafariDaerahUpdateWithoutLaporanVInput>, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanVInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumTingkatKepengurusanFilter<$PrismaModel = never> = {
    equals?: $Enums.TingkatKepengurusan | EnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    in?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    notIn?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    not?: NestedEnumTingkatKepengurusanFilter<$PrismaModel> | $Enums.TingkatKepengurusan
  }

  export type NestedEnumTingkatKepengurusanWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TingkatKepengurusan | EnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    in?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    notIn?: $Enums.TingkatKepengurusan[] | ListEnumTingkatKepengurusanFieldRefInput<$PrismaModel>
    not?: NestedEnumTingkatKepengurusanWithAggregatesFilter<$PrismaModel> | $Enums.TingkatKepengurusan
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTingkatKepengurusanFilter<$PrismaModel>
    _max?: NestedEnumTingkatKepengurusanFilter<$PrismaModel>
  }

  export type NestedEnumStatusBasecampFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBasecamp | EnumStatusBasecampFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusBasecampFilter<$PrismaModel> | $Enums.StatusBasecamp
  }

  export type NestedEnumStatusBasecampWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusBasecamp | EnumStatusBasecampFieldRefInput<$PrismaModel>
    in?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusBasecamp[] | ListEnumStatusBasecampFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusBasecampWithAggregatesFilter<$PrismaModel> | $Enums.StatusBasecamp
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusBasecampFilter<$PrismaModel>
    _max?: NestedEnumStatusBasecampFilter<$PrismaModel>
  }

  export type NestedEnumJenisPondokNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisPondok | EnumJenisPondokFieldRefInput<$PrismaModel> | null
    in?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    not?: NestedEnumJenisPondokNullableFilter<$PrismaModel> | $Enums.JenisPondok | null
  }

  export type NestedEnumJenisPondokNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisPondok | EnumJenisPondokFieldRefInput<$PrismaModel> | null
    in?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.JenisPondok[] | ListEnumJenisPondokFieldRefInput<$PrismaModel> | null
    not?: NestedEnumJenisPondokNullableWithAggregatesFilter<$PrismaModel> | $Enums.JenisPondok | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumJenisPondokNullableFilter<$PrismaModel>
    _max?: NestedEnumJenisPondokNullableFilter<$PrismaModel>
  }

  export type NestedEnumJenisAkunFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisAkun | EnumJenisAkunFieldRefInput<$PrismaModel>
    in?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    notIn?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    not?: NestedEnumJenisAkunFilter<$PrismaModel> | $Enums.JenisAkun
  }

  export type NestedEnumJenisAkunWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JenisAkun | EnumJenisAkunFieldRefInput<$PrismaModel>
    in?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    notIn?: $Enums.JenisAkun[] | ListEnumJenisAkunFieldRefInput<$PrismaModel>
    not?: NestedEnumJenisAkunWithAggregatesFilter<$PrismaModel> | $Enums.JenisAkun
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJenisAkunFilter<$PrismaModel>
    _max?: NestedEnumJenisAkunFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumStatusLaporanSafariFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLaporanSafari | EnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusLaporanSafariFilter<$PrismaModel> | $Enums.StatusLaporanSafari
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumStatusLaporanSafariWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatusLaporanSafari | EnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    in?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatusLaporanSafari[] | ListEnumStatusLaporanSafariFieldRefInput<$PrismaModel>
    not?: NestedEnumStatusLaporanSafariWithAggregatesFilter<$PrismaModel> | $Enums.StatusLaporanSafari
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatusLaporanSafariFilter<$PrismaModel>
    _max?: NestedEnumStatusLaporanSafariFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type ModulSistemCreateWithoutChildrenInput = {
    id?: string
    kode: string
    nama: string
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: ModulSistemCreateNestedOneWithoutChildrenInput
  }

  export type ModulSistemUncheckedCreateWithoutChildrenInput = {
    id?: string
    kode: string
    nama: string
    parentId?: string | null
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ModulSistemCreateOrConnectWithoutChildrenInput = {
    where: ModulSistemWhereUniqueInput
    create: XOR<ModulSistemCreateWithoutChildrenInput, ModulSistemUncheckedCreateWithoutChildrenInput>
  }

  export type ModulSistemCreateWithoutParentInput = {
    id?: string
    kode: string
    nama: string
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: ModulSistemCreateNestedManyWithoutParentInput
  }

  export type ModulSistemUncheckedCreateWithoutParentInput = {
    id?: string
    kode: string
    nama: string
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: ModulSistemUncheckedCreateNestedManyWithoutParentInput
  }

  export type ModulSistemCreateOrConnectWithoutParentInput = {
    where: ModulSistemWhereUniqueInput
    create: XOR<ModulSistemCreateWithoutParentInput, ModulSistemUncheckedCreateWithoutParentInput>
  }

  export type ModulSistemCreateManyParentInputEnvelope = {
    data: ModulSistemCreateManyParentInput | ModulSistemCreateManyParentInput[]
    skipDuplicates?: boolean
  }

  export type ModulSistemUpsertWithoutChildrenInput = {
    update: XOR<ModulSistemUpdateWithoutChildrenInput, ModulSistemUncheckedUpdateWithoutChildrenInput>
    create: XOR<ModulSistemCreateWithoutChildrenInput, ModulSistemUncheckedCreateWithoutChildrenInput>
    where?: ModulSistemWhereInput
  }

  export type ModulSistemUpdateToOneWithWhereWithoutChildrenInput = {
    where?: ModulSistemWhereInput
    data: XOR<ModulSistemUpdateWithoutChildrenInput, ModulSistemUncheckedUpdateWithoutChildrenInput>
  }

  export type ModulSistemUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: ModulSistemUpdateOneWithoutChildrenNestedInput
  }

  export type ModulSistemUncheckedUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ModulSistemUpsertWithWhereUniqueWithoutParentInput = {
    where: ModulSistemWhereUniqueInput
    update: XOR<ModulSistemUpdateWithoutParentInput, ModulSistemUncheckedUpdateWithoutParentInput>
    create: XOR<ModulSistemCreateWithoutParentInput, ModulSistemUncheckedCreateWithoutParentInput>
  }

  export type ModulSistemUpdateWithWhereUniqueWithoutParentInput = {
    where: ModulSistemWhereUniqueInput
    data: XOR<ModulSistemUpdateWithoutParentInput, ModulSistemUncheckedUpdateWithoutParentInput>
  }

  export type ModulSistemUpdateManyWithWhereWithoutParentInput = {
    where: ModulSistemScalarWhereInput
    data: XOR<ModulSistemUpdateManyMutationInput, ModulSistemUncheckedUpdateManyWithoutParentInput>
  }

  export type ModulSistemScalarWhereInput = {
    AND?: ModulSistemScalarWhereInput | ModulSistemScalarWhereInput[]
    OR?: ModulSistemScalarWhereInput[]
    NOT?: ModulSistemScalarWhereInput | ModulSistemScalarWhereInput[]
    id?: StringFilter<"ModulSistem"> | string
    kode?: StringFilter<"ModulSistem"> | string
    nama?: StringFilter<"ModulSistem"> | string
    parentId?: StringNullableFilter<"ModulSistem"> | string | null
    urutan?: IntFilter<"ModulSistem"> | number
    route?: StringNullableFilter<"ModulSistem"> | string | null
    iconKey?: StringNullableFilter<"ModulSistem"> | string | null
    deskripsi?: StringNullableFilter<"ModulSistem"> | string | null
    isActive?: BoolFilter<"ModulSistem"> | boolean
    createdAt?: DateTimeFilter<"ModulSistem"> | Date | string
    updatedAt?: DateTimeFilter<"ModulSistem"> | Date | string
  }

  export type PanitiaSafariDaerahCreateWithoutChildrenInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutChildrenInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutChildrenInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutChildrenInput, PanitiaSafariDaerahUncheckedCreateWithoutChildrenInput>
  }

  export type PanitiaSafariDaerahCreateWithoutParentInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutParentInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutParentInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutParentInput, PanitiaSafariDaerahUncheckedCreateWithoutParentInput>
  }

  export type PanitiaSafariDaerahCreateManyParentInputEnvelope = {
    data: PanitiaSafariDaerahCreateManyParentInput | PanitiaSafariDaerahCreateManyParentInput[]
    skipDuplicates?: boolean
  }

  export type DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    namaDelegasi: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah?: string | null
    jenisPondok?: $Enums.JenisPondok | null
    himpunanPelajar?: string | null
    unitPondok?: string | null
    kamar?: string | null
    dusun?: string | null
    rtRw?: string | null
    desa?: string | null
    kecamatan?: string | null
    kabupatenKota?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    namaDelegasi: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah?: string | null
    jenisPondok?: $Enums.JenisPondok | null
    himpunanPelajar?: string | null
    unitPondok?: string | null
    kamar?: string | null
    dusun?: string | null
    rtRw?: string | null
    desa?: string | null
    kecamatan?: string | null
    kabupatenKota?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DelegasiSafariRamadanCreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: DelegasiSafariRamadanWhereUniqueInput
    create: XOR<DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInputEnvelope = {
    data: DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInput | DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type LaporanSafariICreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: number
    jumlahDelegasiNonWajib?: number
    jumlahDelegasiQodlo?: number
    teknisPemberangkatan?: string | null
    lokasiSafariDakwah?: string | null
    titikDakwah?: string | null
    titikMukim?: string | null
    mckDanFasilitas?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: number
    jumlahDelegasiNonWajib?: number
    jumlahDelegasiQodlo?: number
    teknisPemberangkatan?: string | null
    lokasiSafariDakwah?: string | null
    titikDakwah?: string | null
    titikMukim?: string | null
    mckDanFasilitas?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariICreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIWhereUniqueInput
    create: XOR<LaporanSafariICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariICreateManyPanitiaSafariDaerahInputEnvelope = {
    data: LaporanSafariICreateManyPanitiaSafariDaerahInput | LaporanSafariICreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type LaporanSafariIICreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: string | null
    konsumsi?: string | null
    kondisiEkonomiMasyarakat?: string | null
    sikapPerhatianPcPwHimasal?: string | null
    cekDataDelegasiDanMediator?: string | null
    sowanTokohMasyarakat?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: string | null
    konsumsi?: string | null
    kondisiEkonomiMasyarakat?: string | null
    sikapPerhatianPcPwHimasal?: string | null
    cekDataDelegasiDanMediator?: string | null
    sowanTokohMasyarakat?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIICreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIWhereUniqueInput
    create: XOR<LaporanSafariIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIICreateManyPanitiaSafariDaerahInputEnvelope = {
    data: LaporanSafariIICreateManyPanitiaSafariDaerahInput | LaporanSafariIICreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: string | null
    teknisPemantauanPcPwBsr?: string | null
    partisipasiMasyarakat?: string | null
    perkembanganKegiatanDelegasi?: string | null
    muasyarahDanAnjangsana?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: string | null
    teknisPemantauanPcPwBsr?: string | null
    partisipasiMasyarakat?: string | null
    perkembanganKegiatanDelegasi?: string | null
    muasyarahDanAnjangsana?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIICreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIIWhereUniqueInput
    create: XOR<LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIICreateManyPanitiaSafariDaerahInputEnvelope = {
    data: LaporanSafariIIICreateManyPanitiaSafariDaerahInput | LaporanSafariIIICreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    laporanHasilSidak?: string | null
    tanggapanMasyarakat?: string | null
    tingkatDayaSerapMateri?: string | null
    perkembanganProgramPanitia?: string | null
    perkembanganMuasyarah?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    laporanHasilSidak?: string | null
    tanggapanMasyarakat?: string | null
    tingkatDayaSerapMateri?: string | null
    perkembanganProgramPanitia?: string | null
    perkembanganMuasyarah?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIVCreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIVWhereUniqueInput
    create: XOR<LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIVCreateManyPanitiaSafariDaerahInputEnvelope = {
    data: LaporanSafariIVCreateManyPanitiaSafariDaerahInput | LaporanSafariIVCreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type LaporanSafariVCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: string | null
    validasiDataDelegasi?: string | null
    masukanDariMasyarakat?: string | null
    tindakLanjut?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: string | null
    validasiDataDelegasi?: string | null
    masukanDariMasyarakat?: string | null
    tindakLanjut?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariVCreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariVWhereUniqueInput
    create: XOR<LaporanSafariVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariVCreateManyPanitiaSafariDaerahInputEnvelope = {
    data: LaporanSafariVCreateManyPanitiaSafariDaerahInput | LaporanSafariVCreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type AkunCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AkunUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AkunCreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: AkunWhereUniqueInput
    create: XOR<AkunCreateWithoutPanitiaSafariDaerahInput, AkunUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type AkunCreateManyPanitiaSafariDaerahInputEnvelope = {
    data: AkunCreateManyPanitiaSafariDaerahInput | AkunCreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type BasecampCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun?: string | null
    kapasitas?: number
    penanggungJawab?: string | null
    noHp?: string | null
    status?: $Enums.StatusBasecamp
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput = {
    id?: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun?: string | null
    kapasitas?: number
    penanggungJawab?: string | null
    noHp?: string | null
    status?: $Enums.StatusBasecamp
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BasecampCreateOrConnectWithoutPanitiaSafariDaerahInput = {
    where: BasecampWhereUniqueInput
    create: XOR<BasecampCreateWithoutPanitiaSafariDaerahInput, BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type BasecampCreateManyPanitiaSafariDaerahInputEnvelope = {
    data: BasecampCreateManyPanitiaSafariDaerahInput | BasecampCreateManyPanitiaSafariDaerahInput[]
    skipDuplicates?: boolean
  }

  export type PanitiaSafariDaerahUpsertWithoutChildrenInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutChildrenInput, PanitiaSafariDaerahUncheckedUpdateWithoutChildrenInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutChildrenInput, PanitiaSafariDaerahUncheckedCreateWithoutChildrenInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutChildrenInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutChildrenInput, PanitiaSafariDaerahUncheckedUpdateWithoutChildrenInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUpsertWithWhereUniqueWithoutParentInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    update: XOR<PanitiaSafariDaerahUpdateWithoutParentInput, PanitiaSafariDaerahUncheckedUpdateWithoutParentInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutParentInput, PanitiaSafariDaerahUncheckedCreateWithoutParentInput>
  }

  export type PanitiaSafariDaerahUpdateWithWhereUniqueWithoutParentInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutParentInput, PanitiaSafariDaerahUncheckedUpdateWithoutParentInput>
  }

  export type PanitiaSafariDaerahUpdateManyWithWhereWithoutParentInput = {
    where: PanitiaSafariDaerahScalarWhereInput
    data: XOR<PanitiaSafariDaerahUpdateManyMutationInput, PanitiaSafariDaerahUncheckedUpdateManyWithoutParentInput>
  }

  export type PanitiaSafariDaerahScalarWhereInput = {
    AND?: PanitiaSafariDaerahScalarWhereInput | PanitiaSafariDaerahScalarWhereInput[]
    OR?: PanitiaSafariDaerahScalarWhereInput[]
    NOT?: PanitiaSafariDaerahScalarWhereInput | PanitiaSafariDaerahScalarWhereInput[]
    id?: StringFilter<"PanitiaSafariDaerah"> | string
    nama?: StringFilter<"PanitiaSafariDaerah"> | string
    kodeIndeks?: StringFilter<"PanitiaSafariDaerah"> | string
    tingkat?: EnumTingkatKepengurusanFilter<"PanitiaSafariDaerah"> | $Enums.TingkatKepengurusan
    parentId?: StringNullableFilter<"PanitiaSafariDaerah"> | string | null
    akunId?: StringNullableFilter<"PanitiaSafariDaerah"> | string | null
    createdAt?: DateTimeFilter<"PanitiaSafariDaerah"> | Date | string
    updatedAt?: DateTimeFilter<"PanitiaSafariDaerah"> | Date | string
  }

  export type DelegasiSafariRamadanUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: DelegasiSafariRamadanWhereUniqueInput
    update: XOR<DelegasiSafariRamadanUpdateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<DelegasiSafariRamadanCreateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type DelegasiSafariRamadanUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: DelegasiSafariRamadanWhereUniqueInput
    data: XOR<DelegasiSafariRamadanUpdateWithoutPanitiaSafariDaerahInput, DelegasiSafariRamadanUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type DelegasiSafariRamadanUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: DelegasiSafariRamadanScalarWhereInput
    data: XOR<DelegasiSafariRamadanUpdateManyMutationInput, DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type DelegasiSafariRamadanScalarWhereInput = {
    AND?: DelegasiSafariRamadanScalarWhereInput | DelegasiSafariRamadanScalarWhereInput[]
    OR?: DelegasiSafariRamadanScalarWhereInput[]
    NOT?: DelegasiSafariRamadanScalarWhereInput | DelegasiSafariRamadanScalarWhereInput[]
    id?: StringFilter<"DelegasiSafariRamadan"> | string
    namaDelegasi?: StringFilter<"DelegasiSafariRamadan"> | string
    panitiaSafariDaerahId?: StringFilter<"DelegasiSafariRamadan"> | string
    titikDakwah?: StringFilter<"DelegasiSafariRamadan"> | string
    titikMukim?: StringFilter<"DelegasiSafariRamadan"> | string
    namaMediator?: StringFilter<"DelegasiSafariRamadan"> | string
    asalDaerah?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    jenisPondok?: EnumJenisPondokNullableFilter<"DelegasiSafariRamadan"> | $Enums.JenisPondok | null
    himpunanPelajar?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    unitPondok?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kamar?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    dusun?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    rtRw?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    desa?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kecamatan?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    kabupatenKota?: StringNullableFilter<"DelegasiSafariRamadan"> | string | null
    createdAt?: DateTimeFilter<"DelegasiSafariRamadan"> | Date | string
    updatedAt?: DateTimeFilter<"DelegasiSafariRamadan"> | Date | string
  }

  export type LaporanSafariIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIWhereUniqueInput
    update: XOR<LaporanSafariIUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<LaporanSafariICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIWhereUniqueInput
    data: XOR<LaporanSafariIUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIScalarWhereInput
    data: XOR<LaporanSafariIUpdateManyMutationInput, LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIScalarWhereInput = {
    AND?: LaporanSafariIScalarWhereInput | LaporanSafariIScalarWhereInput[]
    OR?: LaporanSafariIScalarWhereInput[]
    NOT?: LaporanSafariIScalarWhereInput | LaporanSafariIScalarWhereInput[]
    id?: StringFilter<"LaporanSafariI"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariI"> | string
    periode?: StringFilter<"LaporanSafariI"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariI"> | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFilter<"LaporanSafariI"> | number
    jumlahDelegasiNonWajib?: IntFilter<"LaporanSafariI"> | number
    jumlahDelegasiQodlo?: IntFilter<"LaporanSafariI"> | number
    teknisPemberangkatan?: StringNullableFilter<"LaporanSafariI"> | string | null
    lokasiSafariDakwah?: StringNullableFilter<"LaporanSafariI"> | string | null
    titikDakwah?: StringNullableFilter<"LaporanSafariI"> | string | null
    titikMukim?: StringNullableFilter<"LaporanSafariI"> | string | null
    mckDanFasilitas?: StringNullableFilter<"LaporanSafariI"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariI"> | string | null
    createdById?: StringFilter<"LaporanSafariI"> | string
    unitId?: StringNullableFilter<"LaporanSafariI"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariI"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariI"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariI"> | Date | string
  }

  export type LaporanSafariIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIWhereUniqueInput
    update: XOR<LaporanSafariIIUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<LaporanSafariIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIWhereUniqueInput
    data: XOR<LaporanSafariIIUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIIUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIScalarWhereInput
    data: XOR<LaporanSafariIIUpdateManyMutationInput, LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIScalarWhereInput = {
    AND?: LaporanSafariIIScalarWhereInput | LaporanSafariIIScalarWhereInput[]
    OR?: LaporanSafariIIScalarWhereInput[]
    NOT?: LaporanSafariIIScalarWhereInput | LaporanSafariIIScalarWhereInput[]
    id?: StringFilter<"LaporanSafariII"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariII"> | string
    periode?: StringFilter<"LaporanSafariII"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariII"> | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: StringNullableFilter<"LaporanSafariII"> | string | null
    konsumsi?: StringNullableFilter<"LaporanSafariII"> | string | null
    kondisiEkonomiMasyarakat?: StringNullableFilter<"LaporanSafariII"> | string | null
    sikapPerhatianPcPwHimasal?: StringNullableFilter<"LaporanSafariII"> | string | null
    cekDataDelegasiDanMediator?: StringNullableFilter<"LaporanSafariII"> | string | null
    sowanTokohMasyarakat?: StringNullableFilter<"LaporanSafariII"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariII"> | string | null
    createdById?: StringFilter<"LaporanSafariII"> | string
    unitId?: StringNullableFilter<"LaporanSafariII"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariII"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariII"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariII"> | Date | string
  }

  export type LaporanSafariIIIUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIIWhereUniqueInput
    update: XOR<LaporanSafariIIIUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<LaporanSafariIIICreateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIIUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIIWhereUniqueInput
    data: XOR<LaporanSafariIIIUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIIIUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIIUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIIIScalarWhereInput
    data: XOR<LaporanSafariIIIUpdateManyMutationInput, LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIIIScalarWhereInput = {
    AND?: LaporanSafariIIIScalarWhereInput | LaporanSafariIIIScalarWhereInput[]
    OR?: LaporanSafariIIIScalarWhereInput[]
    NOT?: LaporanSafariIIIScalarWhereInput | LaporanSafariIIIScalarWhereInput[]
    id?: StringFilter<"LaporanSafariIII"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariIII"> | string
    periode?: StringFilter<"LaporanSafariIII"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariIII"> | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: StringNullableFilter<"LaporanSafariIII"> | string | null
    teknisPemantauanPcPwBsr?: StringNullableFilter<"LaporanSafariIII"> | string | null
    partisipasiMasyarakat?: StringNullableFilter<"LaporanSafariIII"> | string | null
    perkembanganKegiatanDelegasi?: StringNullableFilter<"LaporanSafariIII"> | string | null
    muasyarahDanAnjangsana?: StringNullableFilter<"LaporanSafariIII"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariIII"> | string | null
    createdById?: StringFilter<"LaporanSafariIII"> | string
    unitId?: StringNullableFilter<"LaporanSafariIII"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariIII"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariIII"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariIII"> | Date | string
  }

  export type LaporanSafariIVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIVWhereUniqueInput
    update: XOR<LaporanSafariIVUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<LaporanSafariIVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIVWhereUniqueInput
    data: XOR<LaporanSafariIVUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariIVUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariIVScalarWhereInput
    data: XOR<LaporanSafariIVUpdateManyMutationInput, LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariIVScalarWhereInput = {
    AND?: LaporanSafariIVScalarWhereInput | LaporanSafariIVScalarWhereInput[]
    OR?: LaporanSafariIVScalarWhereInput[]
    NOT?: LaporanSafariIVScalarWhereInput | LaporanSafariIVScalarWhereInput[]
    id?: StringFilter<"LaporanSafariIV"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariIV"> | string
    periode?: StringFilter<"LaporanSafariIV"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariIV"> | $Enums.StatusLaporanSafari
    laporanHasilSidak?: StringNullableFilter<"LaporanSafariIV"> | string | null
    tanggapanMasyarakat?: StringNullableFilter<"LaporanSafariIV"> | string | null
    tingkatDayaSerapMateri?: StringNullableFilter<"LaporanSafariIV"> | string | null
    perkembanganProgramPanitia?: StringNullableFilter<"LaporanSafariIV"> | string | null
    perkembanganMuasyarah?: StringNullableFilter<"LaporanSafariIV"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariIV"> | string | null
    createdById?: StringFilter<"LaporanSafariIV"> | string
    unitId?: StringNullableFilter<"LaporanSafariIV"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariIV"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariIV"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariIV"> | Date | string
  }

  export type LaporanSafariVUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariVWhereUniqueInput
    update: XOR<LaporanSafariVUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<LaporanSafariVCreateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariVUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariVWhereUniqueInput
    data: XOR<LaporanSafariVUpdateWithoutPanitiaSafariDaerahInput, LaporanSafariVUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariVUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: LaporanSafariVScalarWhereInput
    data: XOR<LaporanSafariVUpdateManyMutationInput, LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type LaporanSafariVScalarWhereInput = {
    AND?: LaporanSafariVScalarWhereInput | LaporanSafariVScalarWhereInput[]
    OR?: LaporanSafariVScalarWhereInput[]
    NOT?: LaporanSafariVScalarWhereInput | LaporanSafariVScalarWhereInput[]
    id?: StringFilter<"LaporanSafariV"> | string
    panitiaSafariDaerahId?: StringFilter<"LaporanSafariV"> | string
    periode?: StringFilter<"LaporanSafariV"> | string
    status?: EnumStatusLaporanSafariFilter<"LaporanSafariV"> | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: StringNullableFilter<"LaporanSafariV"> | string | null
    validasiDataDelegasi?: StringNullableFilter<"LaporanSafariV"> | string | null
    masukanDariMasyarakat?: StringNullableFilter<"LaporanSafariV"> | string | null
    tindakLanjut?: StringNullableFilter<"LaporanSafariV"> | string | null
    catatanPenerimaan?: StringNullableFilter<"LaporanSafariV"> | string | null
    createdById?: StringFilter<"LaporanSafariV"> | string
    unitId?: StringNullableFilter<"LaporanSafariV"> | string | null
    deletedAt?: DateTimeNullableFilter<"LaporanSafariV"> | Date | string | null
    createdAt?: DateTimeFilter<"LaporanSafariV"> | Date | string
    updatedAt?: DateTimeFilter<"LaporanSafariV"> | Date | string
  }

  export type AkunUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: AkunWhereUniqueInput
    update: XOR<AkunUpdateWithoutPanitiaSafariDaerahInput, AkunUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<AkunCreateWithoutPanitiaSafariDaerahInput, AkunUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type AkunUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: AkunWhereUniqueInput
    data: XOR<AkunUpdateWithoutPanitiaSafariDaerahInput, AkunUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type AkunUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: AkunScalarWhereInput
    data: XOR<AkunUpdateManyMutationInput, AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type AkunScalarWhereInput = {
    AND?: AkunScalarWhereInput | AkunScalarWhereInput[]
    OR?: AkunScalarWhereInput[]
    NOT?: AkunScalarWhereInput | AkunScalarWhereInput[]
    id?: StringFilter<"Akun"> | string
    nama?: StringFilter<"Akun"> | string
    email?: StringFilter<"Akun"> | string
    jenisAkun?: EnumJenisAkunFilter<"Akun"> | $Enums.JenisAkun
    panitiaSafariDaerahId?: StringNullableFilter<"Akun"> | string | null
    createdAt?: DateTimeFilter<"Akun"> | Date | string
    updatedAt?: DateTimeFilter<"Akun"> | Date | string
  }

  export type BasecampUpsertWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: BasecampWhereUniqueInput
    update: XOR<BasecampUpdateWithoutPanitiaSafariDaerahInput, BasecampUncheckedUpdateWithoutPanitiaSafariDaerahInput>
    create: XOR<BasecampCreateWithoutPanitiaSafariDaerahInput, BasecampUncheckedCreateWithoutPanitiaSafariDaerahInput>
  }

  export type BasecampUpdateWithWhereUniqueWithoutPanitiaSafariDaerahInput = {
    where: BasecampWhereUniqueInput
    data: XOR<BasecampUpdateWithoutPanitiaSafariDaerahInput, BasecampUncheckedUpdateWithoutPanitiaSafariDaerahInput>
  }

  export type BasecampUpdateManyWithWhereWithoutPanitiaSafariDaerahInput = {
    where: BasecampScalarWhereInput
    data: XOR<BasecampUpdateManyMutationInput, BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahInput>
  }

  export type BasecampScalarWhereInput = {
    AND?: BasecampScalarWhereInput | BasecampScalarWhereInput[]
    OR?: BasecampScalarWhereInput[]
    NOT?: BasecampScalarWhereInput | BasecampScalarWhereInput[]
    id?: StringFilter<"Basecamp"> | string
    panitiaSafariDaerahId?: StringFilter<"Basecamp"> | string
    nama?: StringFilter<"Basecamp"> | string
    alamat?: StringFilter<"Basecamp"> | string
    provinsi?: StringFilter<"Basecamp"> | string
    kabupaten?: StringFilter<"Basecamp"> | string
    kecamatan?: StringFilter<"Basecamp"> | string
    dusun?: StringNullableFilter<"Basecamp"> | string | null
    kapasitas?: IntFilter<"Basecamp"> | number
    penanggungJawab?: StringNullableFilter<"Basecamp"> | string | null
    noHp?: StringNullableFilter<"Basecamp"> | string | null
    status?: EnumStatusBasecampFilter<"Basecamp"> | $Enums.StatusBasecamp
    createdAt?: DateTimeFilter<"Basecamp"> | Date | string
    updatedAt?: DateTimeFilter<"Basecamp"> | Date | string
  }

  export type PanitiaSafariDaerahCreateWithoutBasecampInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutBasecampInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutBasecampInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutBasecampInput, PanitiaSafariDaerahUncheckedCreateWithoutBasecampInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutBasecampInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutBasecampInput, PanitiaSafariDaerahUncheckedUpdateWithoutBasecampInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutBasecampInput, PanitiaSafariDaerahUncheckedCreateWithoutBasecampInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutBasecampInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutBasecampInput, PanitiaSafariDaerahUncheckedUpdateWithoutBasecampInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutBasecampInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutBasecampInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutDelegasiInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutDelegasiInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutDelegasiInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutDelegasiInput, PanitiaSafariDaerahUncheckedCreateWithoutDelegasiInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutDelegasiInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutDelegasiInput, PanitiaSafariDaerahUncheckedUpdateWithoutDelegasiInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutDelegasiInput, PanitiaSafariDaerahUncheckedCreateWithoutDelegasiInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutDelegasiInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutDelegasiInput, PanitiaSafariDaerahUncheckedUpdateWithoutDelegasiInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutDelegasiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutDelegasiInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutAkunInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutAkunInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutAkunInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutAkunInput, PanitiaSafariDaerahUncheckedCreateWithoutAkunInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutAkunInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutAkunInput, PanitiaSafariDaerahUncheckedUpdateWithoutAkunInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutAkunInput, PanitiaSafariDaerahUncheckedCreateWithoutAkunInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutAkunInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutAkunInput, PanitiaSafariDaerahUncheckedUpdateWithoutAkunInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutAkunInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutLaporanIInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutLaporanIInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutLaporanIInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutLaporanIInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutLaporanIInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutLaporanIIInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutLaporanIIInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutLaporanIIInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIIInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIIInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIIInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutLaporanIIInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutLaporanIIIInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIIInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutLaporanIIIInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIIInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutLaporanIIIInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIIIInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIIInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIIIInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIIIInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIIIInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIIIInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIIInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutLaporanIIIInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIIIInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutLaporanIVInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutLaporanIVInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanV?: LaporanSafariVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutLaporanIVInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIVInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutLaporanIVInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIVInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIVInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanIVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanIVInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanIVInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutLaporanIVInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIVInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutLaporanIVInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutLaporanIVInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahCreateWithoutLaporanVInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: PanitiaSafariDaerahCreateNestedOneWithoutChildrenInput
    children?: PanitiaSafariDaerahCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIICreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahUncheckedCreateWithoutLaporanVInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    parentId?: string | null
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: PanitiaSafariDaerahUncheckedCreateNestedManyWithoutParentInput
    delegasi?: DelegasiSafariRamadanUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanI?: LaporanSafariIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanII?: LaporanSafariIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIII?: LaporanSafariIIIUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    laporanIV?: LaporanSafariIVUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    akun?: AkunUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
    basecamp?: BasecampUncheckedCreateNestedManyWithoutPanitiaSafariDaerahInput
  }

  export type PanitiaSafariDaerahCreateOrConnectWithoutLaporanVInput = {
    where: PanitiaSafariDaerahWhereUniqueInput
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanVInput>
  }

  export type PanitiaSafariDaerahUpsertWithoutLaporanVInput = {
    update: XOR<PanitiaSafariDaerahUpdateWithoutLaporanVInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanVInput>
    create: XOR<PanitiaSafariDaerahCreateWithoutLaporanVInput, PanitiaSafariDaerahUncheckedCreateWithoutLaporanVInput>
    where?: PanitiaSafariDaerahWhereInput
  }

  export type PanitiaSafariDaerahUpdateToOneWithWhereWithoutLaporanVInput = {
    where?: PanitiaSafariDaerahWhereInput
    data: XOR<PanitiaSafariDaerahUpdateWithoutLaporanVInput, PanitiaSafariDaerahUncheckedUpdateWithoutLaporanVInput>
  }

  export type PanitiaSafariDaerahUpdateWithoutLaporanVInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: PanitiaSafariDaerahUpdateOneWithoutChildrenNestedInput
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutLaporanVInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type ModulSistemCreateManyParentInput = {
    id?: string
    kode: string
    nama: string
    urutan: number
    route?: string | null
    iconKey?: string | null
    deskripsi?: string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ModulSistemUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: ModulSistemUpdateManyWithoutParentNestedInput
  }

  export type ModulSistemUncheckedUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: ModulSistemUncheckedUpdateManyWithoutParentNestedInput
  }

  export type ModulSistemUncheckedUpdateManyWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    kode?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    urutan?: IntFieldUpdateOperationsInput | number
    route?: NullableStringFieldUpdateOperationsInput | string | null
    iconKey?: NullableStringFieldUpdateOperationsInput | string | null
    deskripsi?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PanitiaSafariDaerahCreateManyParentInput = {
    id?: string
    nama: string
    kodeIndeks: string
    tingkat: $Enums.TingkatKepengurusan
    akunId?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DelegasiSafariRamadanCreateManyPanitiaSafariDaerahInput = {
    id?: string
    namaDelegasi: string
    titikDakwah: string
    titikMukim: string
    namaMediator: string
    asalDaerah?: string | null
    jenisPondok?: $Enums.JenisPondok | null
    himpunanPelajar?: string | null
    unitPondok?: string | null
    kamar?: string | null
    dusun?: string | null
    rtRw?: string | null
    desa?: string | null
    kecamatan?: string | null
    kabupatenKota?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariICreateManyPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: number
    jumlahDelegasiNonWajib?: number
    jumlahDelegasiQodlo?: number
    teknisPemberangkatan?: string | null
    lokasiSafariDakwah?: string | null
    titikDakwah?: string | null
    titikMukim?: string | null
    mckDanFasilitas?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIICreateManyPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: string | null
    konsumsi?: string | null
    kondisiEkonomiMasyarakat?: string | null
    sikapPerhatianPcPwHimasal?: string | null
    cekDataDelegasiDanMediator?: string | null
    sowanTokohMasyarakat?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIIICreateManyPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: string | null
    teknisPemantauanPcPwBsr?: string | null
    partisipasiMasyarakat?: string | null
    perkembanganKegiatanDelegasi?: string | null
    muasyarahDanAnjangsana?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariIVCreateManyPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    laporanHasilSidak?: string | null
    tanggapanMasyarakat?: string | null
    tingkatDayaSerapMateri?: string | null
    perkembanganProgramPanitia?: string | null
    perkembanganMuasyarah?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type LaporanSafariVCreateManyPanitiaSafariDaerahInput = {
    id?: string
    periode: string
    status?: $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: string | null
    validasiDataDelegasi?: string | null
    masukanDariMasyarakat?: string | null
    tindakLanjut?: string | null
    catatanPenerimaan?: string | null
    createdById: string
    unitId?: string | null
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AkunCreateManyPanitiaSafariDaerahInput = {
    id?: string
    nama: string
    email: string
    jenisAkun: $Enums.JenisAkun
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BasecampCreateManyPanitiaSafariDaerahInput = {
    id?: string
    nama: string
    alamat: string
    provinsi: string
    kabupaten: string
    kecamatan: string
    dusun?: string | null
    kapasitas?: number
    penanggungJawab?: string | null
    noHp?: string | null
    status?: $Enums.StatusBasecamp
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PanitiaSafariDaerahUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: PanitiaSafariDaerahUncheckedUpdateManyWithoutParentNestedInput
    delegasi?: DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanI?: LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanII?: LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIII?: LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanIV?: LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    laporanV?: LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    akun?: AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
    basecamp?: BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahNestedInput
  }

  export type PanitiaSafariDaerahUncheckedUpdateManyWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    kodeIndeks?: StringFieldUpdateOperationsInput | string
    tingkat?: EnumTingkatKepengurusanFieldUpdateOperationsInput | $Enums.TingkatKepengurusan
    akunId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelegasiSafariRamadanUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelegasiSafariRamadanUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DelegasiSafariRamadanUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    namaDelegasi?: StringFieldUpdateOperationsInput | string
    titikDakwah?: StringFieldUpdateOperationsInput | string
    titikMukim?: StringFieldUpdateOperationsInput | string
    namaMediator?: StringFieldUpdateOperationsInput | string
    asalDaerah?: NullableStringFieldUpdateOperationsInput | string | null
    jenisPondok?: NullableEnumJenisPondokFieldUpdateOperationsInput | $Enums.JenisPondok | null
    himpunanPelajar?: NullableStringFieldUpdateOperationsInput | string | null
    unitPondok?: NullableStringFieldUpdateOperationsInput | string | null
    kamar?: NullableStringFieldUpdateOperationsInput | string | null
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    rtRw?: NullableStringFieldUpdateOperationsInput | string | null
    desa?: NullableStringFieldUpdateOperationsInput | string | null
    kecamatan?: NullableStringFieldUpdateOperationsInput | string | null
    kabupatenKota?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    jumlahDelegasiWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiNonWajib?: IntFieldUpdateOperationsInput | number
    jumlahDelegasiQodlo?: IntFieldUpdateOperationsInput | number
    teknisPemberangkatan?: NullableStringFieldUpdateOperationsInput | string | null
    lokasiSafariDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikDakwah?: NullableStringFieldUpdateOperationsInput | string | null
    titikMukim?: NullableStringFieldUpdateOperationsInput | string | null
    mckDanFasilitas?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    cekKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    konsumsi?: NullableStringFieldUpdateOperationsInput | string | null
    kondisiEkonomiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    sikapPerhatianPcPwHimasal?: NullableStringFieldUpdateOperationsInput | string | null
    cekDataDelegasiDanMediator?: NullableStringFieldUpdateOperationsInput | string | null
    sowanTokohMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIIUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIIUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIIIUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    tingkatKeagamaanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    teknisPemantauanPcPwBsr?: NullableStringFieldUpdateOperationsInput | string | null
    partisipasiMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganKegiatanDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    muasyarahDanAnjangsana?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIVUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIVUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariIVUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    laporanHasilSidak?: NullableStringFieldUpdateOperationsInput | string | null
    tanggapanMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tingkatDayaSerapMateri?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganProgramPanitia?: NullableStringFieldUpdateOperationsInput | string | null
    perkembanganMuasyarah?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariVUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariVUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LaporanSafariVUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    periode?: StringFieldUpdateOperationsInput | string
    status?: EnumStatusLaporanSafariFieldUpdateOperationsInput | $Enums.StatusLaporanSafari
    teknisPenutupanDanPemulangan?: NullableStringFieldUpdateOperationsInput | string | null
    validasiDataDelegasi?: NullableStringFieldUpdateOperationsInput | string | null
    masukanDariMasyarakat?: NullableStringFieldUpdateOperationsInput | string | null
    tindakLanjut?: NullableStringFieldUpdateOperationsInput | string | null
    catatanPenerimaan?: NullableStringFieldUpdateOperationsInput | string | null
    createdById?: StringFieldUpdateOperationsInput | string
    unitId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AkunUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    jenisAkun?: EnumJenisAkunFieldUpdateOperationsInput | $Enums.JenisAkun
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BasecampUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BasecampUncheckedUpdateWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BasecampUncheckedUpdateManyWithoutPanitiaSafariDaerahInput = {
    id?: StringFieldUpdateOperationsInput | string
    nama?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    provinsi?: StringFieldUpdateOperationsInput | string
    kabupaten?: StringFieldUpdateOperationsInput | string
    kecamatan?: StringFieldUpdateOperationsInput | string
    dusun?: NullableStringFieldUpdateOperationsInput | string | null
    kapasitas?: IntFieldUpdateOperationsInput | number
    penanggungJawab?: NullableStringFieldUpdateOperationsInput | string | null
    noHp?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumStatusBasecampFieldUpdateOperationsInput | $Enums.StatusBasecamp
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}