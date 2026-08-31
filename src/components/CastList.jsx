import { useRef } from 'react';
import CastRecord from './CastRecord.jsx';
import styles from './CastList.module.css';

/**
 * Roving focus: one tab stop for the whole list, arrows move within it.
 * Five separate tab stops would make the list the longest thing on the
 * page to tab past for no benefit.
 */
export default function CastList({ casts, selectedId, onSelect }) {
  const refs = useRef([]);

  const move = (index) => {
    const next = (index + casts.length) % casts.length;
    onSelect(casts[next].id);
    refs.current[next]?.focus();
  };

  const onKeyDown = (index) => (event) => {
    const actions = {
      ArrowDown: () => move(index + 1),
      ArrowRight: () => move(index + 1),
      ArrowUp: () => move(index - 1),
      ArrowLeft: () => move(index - 1),
      Home: () => move(0),
      End: () => move(casts.length - 1),
    };

    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  return (
    <div className={styles.list} role="group" aria-label="Bells cast at the foundry">
      {casts.map((cast, index) => (
        <CastRecord
          key={cast.id}
          ref={(node) => {
            refs.current[index] = node;
          }}
          cast={cast}
          selected={cast.id === selectedId}
          onSelect={onSelect}
          onKeyDown={onKeyDown(index)}
        />
      ))}
    </div>
  );
}
