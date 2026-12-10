import dedent from "dedent-js";
import { pretty } from "../test_utils";

describe("sqlFunctionCase option", () => {
  it(`defaults to preserving the case of function names`, async () => {
    expect(await pretty(`SELECT foo(), BAR(), Baz(), ZapZopZup()`)).toBe(dedent`
      SELECT foo(), BAR(), Baz(), ZapZopZup()
    `);
  });

  it(`sqlFunctionCase: "preserve" keeps function names as-is`, async () => {
    expect(
      await pretty(`SELECT foo(), BAR(), Baz(), ZapZopZup()`, {
        sqlFunctionCase: "preserve",
      }),
    ).toBe(dedent`
      SELECT foo(), BAR(), Baz(), ZapZopZup()
    `);
  });

  it(`sqlFunctionCase: "upper" converts function names to uppercase`, async () => {
    expect(
      await pretty(`SELECT foo(), BAR(), Baz(), ZapZopZup()`, {
        sqlFunctionCase: "upper",
      }),
    ).toBe(dedent`
      SELECT FOO(), BAR(), BAZ(), ZAPZOPZUP()
    `);
  });

  it(`sqlFunctionCase: "lower" converts function names to lowercase`, async () => {
    expect(
      await pretty(`SELECT foo(), BAR(), Baz(), ZapZopZup()`, {
        sqlFunctionCase: "lower",
      }),
    ).toBe(dedent`
      SELECT foo(), bar(), baz(), zapzopzup()
    `);
  });

  it(`does not change the case of quoted function names`, async () => {
    expect(
      await pretty(`SELECT "foo"(), foo(), \`foo\`(), [foo]()`, {
        sqlFunctionCase: "upper",
      }),
    ).toBe(dedent`
      SELECT "foo"(), FOO(), \`foo\`(), [foo]()
    `);
  });

  it(`changes case of schema-qualified function names`, async () => {
    expect(
      await pretty(`SELECT schm.foo(a, b)`, {
        sqlFunctionCase: "upper",
      }),
    ).toBe(dedent`
      SELECT schm.FOO(a, b)
    `);
  });

  describe("special builtin functions", () => {
    it(`changes case of cast()`, async () => {
      expect(
        await pretty(`SELECT CAST(a AS INT)`, {
          sqlKeywordCase: "preserve",
          sqlTypeCase: "preserve",
          sqlFunctionCase: "lower",
        }),
      ).toBe(dedent`
        SELECT cast(a AS INT)
      `);
    });

    it(`changes case of raise()`, async () => {
      expect(
        await pretty(`SELECT RAISE(ABORT, 'Oh no')`, {
          sqlKeywordCase: "preserve",
          sqlTypeCase: "preserve",
          sqlFunctionCase: "lower",
        }),
      ).toBe(dedent`
        SELECT raise(ABORT, 'Oh no')
      `);
    });

    it(`changes case of extract()`, async () => {
      expect(
        await pretty(`SELECT EXTRACT(DAY FROM my_date)`, {
          sqlKeywordCase: "preserve",
          sqlTypeCase: "preserve",
          sqlFunctionCase: "lower",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        SELECT extract(DAY FROM my_date)
      `);
    });
  });

  ["FUNCTION", "PROCEDURE"].forEach((funcKw) => {
    it(`changes case of function name in CREATE ${funcKw}`, async () => {
      expect(
        await pretty(`CREATE ${funcKw} foo(a, b) AS ''`, {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        CREATE ${funcKw} FOO(a, b) AS ''
      `);
    });

    it(`changes case of qualified function name in CREATE ${funcKw}`, async () => {
      expect(
        await pretty(`CREATE ${funcKw} scm.foo(a, b) AS ''`, {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        CREATE ${funcKw} scm.FOO(a, b) AS ''
     `);
    });

    it(`changes case of function name in ALTER ${funcKw}`, async () => {
      expect(
        await pretty(`ALTER ${funcKw} foo RENAME TO bar`, {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        ALTER ${funcKw} FOO RENAME TO BAR
      `);
    });

    it(`changes case of qualified function name in ALTER ${funcKw}`, async () => {
      expect(
        await pretty(`ALTER ${funcKw} scm1.foo RENAME TO scm2.bar`, {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        ALTER ${funcKw} scm1.FOO RENAME TO scm2.BAR
      `);
    });

    it(`changes case of function name in DROP ${funcKw}`, async () => {
      expect(
        await pretty(`DROP ${funcKw} foo`, {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        DROP ${funcKw} FOO
      `);
    });

    it(`changes case of qualified function name in DROP ${funcKw}`, async () => {
      expect(
        await pretty(`DROP ${funcKw} scm.foo`, {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        }),
      ).toBe(dedent`
        DROP ${funcKw} scm.FOO
      `);
    });
  });

  it(`changes case of function name in CREATE TRIGGER`, async () => {
    expect(
      await pretty(
        `
        CREATE TRIGGER my_trig
        AFTER TRUNCATE ON my_tbl
        EXECUTE FUNCTION my_func(1, 2, 3)
      `,
        {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        },
      ),
    ).toBe(dedent`
      CREATE TRIGGER my_trig
      AFTER TRUNCATE ON my_tbl
      EXECUTE FUNCTION MY_FUNC(1, 2, 3)
    `);
  });

  it(`changes case of qualified function name in CREATE TRIGGER`, async () => {
    expect(
      await pretty(
        `
        CREATE TRIGGER my_trig
        AFTER TRUNCATE ON my_tbl
        EXECUTE FUNCTION schm.my_func(1, 2, 3)
      `,
        {
          sqlFunctionCase: "upper",
          dialect: "postgresql",
        },
      ),
    ).toBe(dedent`
      CREATE TRIGGER my_trig
      AFTER TRUNCATE ON my_tbl
      EXECUTE FUNCTION schm.MY_FUNC(1, 2, 3)
    `);
  });
});
