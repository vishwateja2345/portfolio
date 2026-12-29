/* eslint-disable react/prop-types */
import { useInView } from "../hooks/useInView";

/**
 * Deferred section wrapper.
 * Does NOT mount children until the sentinel enters the viewport.
 * Combines IntersectionObserver + React.lazy for true deferred loading.
 */
const DeferredSection = ({ children, id, force = false, minHeight = "50vh", rootMargin = "300px" }) => {
  const [ref, isInView] = useInView({ rootMargin, triggerOnce: true });
  const mounted = isInView || force;

  return (
    <div id={id} ref={ref} style={{ minHeight: mounted ? "auto" : minHeight }}>
      {mounted ? children : null}
    </div>
  );
};

export default DeferredSection;
