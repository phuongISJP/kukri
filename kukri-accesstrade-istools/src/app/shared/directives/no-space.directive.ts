import { Directive, HostListener } from "@angular/core";
import { spaceKeyCode, pasteKeyCode } from '../constants/common'

@Directive({
  selector: "[noSpace]"
})
export class NoSpaceDirective {
  @HostListener("keydown", ["$event"])
  onkeydown( event: KeyboardEvent ) {
      if ( event.keyCode == spaceKeyCode ) {
          event.preventDefault();
      }
  }

  @HostListener("keyup", ["$event"])
  onkeyup( event: KeyboardEvent ) {
      if ( event.keyCode == pasteKeyCode ) {
          const target = event.srcElement as HTMLInputElement
          target.value = target.value.replace( / /g, '' );
      }
  }
}
