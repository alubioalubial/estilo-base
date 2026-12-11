// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Badge,
  Button,
  Checkbox,
  Chip,
  EmptyState,
  Field,
  FilterBar,
  FormActions,
  LinkButton,
  Notice,
  PageHead,
  Section,
  Segmented,
  Sheet,
  Switch,
  Tabs,
  Toast,
} from '../src/index';

afterEach(cleanup);

describe('Button', () => {
  it('es type="button" por defecto y pinta sus clases', () => {
    render(<Button variant="danger">Borrar</Button>);
    const b = screen.getByRole('button', { name: 'Borrar' });
    expect(b.getAttribute('type')).toBe('button');
    expect(b.className).toBe('btn btn--danger');
  });
  it('el de icono toma su nombre accesible de `label`', () => {
    render(
      <Button variant="icon" label="Cerrar">
        <svg aria-hidden="true" />
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Cerrar' }).className).toBe('btn btn--icon');
  });
  it('desactivado no llama a onClick', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Guardar
      </Button>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));
    expect(onClick).not.toHaveBeenCalled();
  });
  it('LinkButton', () => {
    render(<LinkButton>Ver más</LinkButton>);
    expect(screen.getByRole('button', { name: 'Ver más' }).className).toBe('link-button');
  });
});

describe('Field', () => {
  it('enlaza la etiqueta, la ayuda y el error con el control', () => {
    render(
      <Field label="Nombre" help="Como lo verán los demás" error="Escribe un nombre">
        <input />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Nombre' });
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const ids = input.getAttribute('aria-describedby')!.split(' ');
    expect(ids.map((id) => document.getElementById(id)!.textContent)).toEqual(['Como lo verán los demás', 'Escribe un nombre']);
  });
  it('sin error no marca el control como inválido', () => {
    render(
      <Field label="Nombre">
        <input id="n" />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Nombre' });
    expect(input.id).toBe('n');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });
});

describe('Checkbox y Switch', () => {
  it('la casilla avisa del nuevo valor', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Solo aquí" checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole('checkbox', { name: 'Solo aquí' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });
  it('el interruptor tiene el papel switch y aria-checked', () => {
    render(<Switch label="Avisos" checked onChange={() => undefined} />);
    expect(screen.getByRole('switch', { name: 'Avisos' }).getAttribute('aria-checked')).toBe('true');
  });
});

describe('Chip, Tabs y Segmented', () => {
  it('Chip usa aria-pressed', () => {
    render(<Chip pressed>Legumbres</Chip>);
    expect(screen.getByRole('button', { name: 'Legumbres' }).getAttribute('aria-pressed')).toBe('true');
  });
  const items = [
    { value: 'a', label: 'Uno' },
    { value: 'b', label: 'Dos' },
  ] as const;
  it('Tabs: tablist, tab y aria-selected; cambia al pulsar', () => {
    function T() {
      const [v, setV] = useState<'a' | 'b'>('a');
      return <Tabs items={items} value={v} onChange={setV} label="Ubicación" />;
    }
    render(<T />);
    expect(screen.getByRole('tablist', { name: 'Ubicación' })).toBeTruthy();
    fireEvent.click(screen.getByRole('tab', { name: 'Dos' }));
    expect(screen.getByRole('tab', { name: 'Dos' }).getAttribute('aria-selected')).toBe('true');
    expect(screen.getByRole('tab', { name: 'Uno' }).getAttribute('aria-selected')).toBe('false');
  });
  it('Segmented: grupo con aria-pressed', () => {
    render(<Segmented items={items} value="b" onChange={() => undefined} label="Recetas" />);
    expect(screen.getByRole('group', { name: 'Recetas' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Dos' }).getAttribute('aria-pressed')).toBe('true');
  });
});

describe('Sheet', () => {
  function Host() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button type="button" onClick={() => setOpen(true)}>
          Abrir
        </button>
        <Sheet open={open} onClose={() => setOpen(false)} title="Producto">
          <input aria-label="Nombre" />
        </Sheet>
      </>
    );
  }
  it('modal con nombre, foco en el primer campo, Escape cierra y el foco vuelve', () => {
    render(<Host />);
    const opener = screen.getByRole('button', { name: 'Abrir' });
    opener.focus();
    fireEvent.click(opener);
    const dialog = screen.getByRole('dialog', { name: 'Producto' });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(document.activeElement).toBe(screen.getByRole('textbox', { name: 'Nombre' }));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });
});

describe('FormActions', () => {
  it('«Cancelar» y el principal, el principal el último', () => {
    const onCancel = vi.fn();
    render(<FormActions submitLabel="Crear" cancelLabel="Cancelar" onCancel={onCancel} start={<button type="button">Eliminar</button>} />);
    const names = screen.getAllByRole('button').map((b) => b.textContent);
    expect(names).toEqual(['Eliminar', 'Cancelar', 'Crear']);
    expect(screen.getByRole('button', { name: 'Crear' }).getAttribute('type')).toBe('submit');
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(onCancel).toHaveBeenCalled();
  });
});

describe('avisos y demás', () => {
  it('Notice de peligro es una alerta y su cierre lleva el texto dado', () => {
    const onClose = vi.fn();
    render(
      <Notice tone="danger" onClose={onClose} closeLabel="Entendido">
        No se pudo guardar
      </Notice>,
    );
    expect(screen.getByRole('alert').textContent).toContain('No se pudo guardar');
    fireEvent.click(screen.getByRole('button', { name: 'Entendido' }));
    expect(onClose).toHaveBeenCalled();
  });
  it('Notice de aviso y Toast son estados', () => {
    render(
      <>
        <Notice>Atención</Notice>
        <Toast action={<button type="button">Deshacer</button>}>Borrado</Toast>
      </>,
    );
    expect(screen.getAllByRole('status')).toHaveLength(2);
  });
  it('Section, PageHead, FilterBar, Badge y EmptyState', () => {
    render(
      <>
        <PageHead title="Recetas" actions={<button type="button">Nueva</button>} />
        <FilterBar label="Buscar recetas">
          <input type="search" aria-label="Buscar" />
        </FilterBar>
        <Section id="s" title="Perfil">
          <Badge tone="success">Al día</Badge>
        </Section>
        <EmptyState title="No hay recetas" />
      </>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Recetas' })).toBeTruthy();
    expect(screen.getByRole('search', { name: 'Buscar recetas' })).toBeTruthy();
    expect(screen.getByRole('region', { name: 'Perfil' })).toBeTruthy();
    expect(screen.getByText('Al día').className).toBe('badge badge--success');
    expect(screen.getByText('No hay recetas')).toBeTruthy();
  });
});
