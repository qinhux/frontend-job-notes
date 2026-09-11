export function CssPlayground() {
  return (
    <section className="panel lab-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CSS PLAYGROUND</p>
          <h2>布局与视觉效果</h2>
        </div>
        <code>src/playgrounds/CssPlayground.tsx</code>
      </div>

      <div className="css-labs">
        <article>
          <h3>水平垂直居中</h3>
          <div className="center-stage">
            <div>center</div>
          </div>
        </article>

        <article>
          <h3>渐变边框</h3>
          <div className="gradient-box">gradient border</div>
        </article>

        <article>
          <h3>自适应正方形</h3>
          <div className="responsive-square">1 : 1</div>
        </article>

        <article>
          <h3>0.5px 细线</h3>
          <div className="hairline-demo" />
        </article>
      </div>
    </section>
  );
}
