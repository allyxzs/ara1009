.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1009 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1009 demo

grafico:
	./bin/ara1009 grafico > assets/grafico.svg

serve:
	./bin/ara1009 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1009 grafico > /tmp/ara1009-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1009-grafico-check.svg
	./bin/ara1009 demo > /dev/null
	./bin/ara1009 simulate exemplo/cenario.json > /dev/null
	./bin/ara1009 --version

clean:
	rm -rf node_modules dist
